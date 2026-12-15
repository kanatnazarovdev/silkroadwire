cat << 'EOF' > scripts/crawl-news.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import Parser from "rss-parser";

const parser = new Parser({
  timeout: 12000,
  headers: {
    "User-Agent": "TheSilkRoadWire-EditorialBot/1.0 (https://silkroadwire.com; editorial@silkroadwire.com)",
  },
});

const RSS_FEEDS = [
  { outlet: "The Times of Central Asia", url: "https://timesca.com/feed/", bias: "Regional" },
  { outlet: "RFE/RL Central Asia", url: "https://www.rferl.org/api/z-pqpiev-qpp", bias: "International" },
  { outlet: "The Diplomat (Central Asia)", url: "https://thediplomat.com/regions/central-asia/feed/", bias: "International Analysis" },
  { outlet: "Gazeta.uz (English)", url: "https://www.gazeta.uz/en/rss/", bias: "Independent Domestic" },
  { outlet: "Astana Times", url: "https://astanatimes.com/feed/", bias: "Domestic" },
];

const ARTICLES_FILE = path.resolve("src/data/articles.ts");
const STATE_FILE = path.resolve("scripts/.seen-urls.json");
const DRAFTS_FILE = path.resolve("scripts/.pending-drafts.json");
const OFFSET_FILE = path.resolve("scripts/.tg-offset.txt");

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function formatEstTimestamp(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const est = new Date(d.toLocaleString("en-US", { timeZone: "America/New_York" }));
  return `${months[est.getMonth()]} ${String(est.getDate()).padStart(2, "0")}, ${est.getFullYear()} • ${String(est.getHours()).padStart(2, "0")}:${String(est.getMinutes()).padStart(2, "0")} EST`;
}

function stripHtml(str = "") {
  return str.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

// Dynamic copyright-safe photo lookup via Wikimedia Commons API (no local files)
async function fetchDynamicPhoto(queries = []) {
  const existingContent = fs.existsSync(ARTICLES_FILE) ? fs.readFileSync(ARTICLES_FILE, "utf8") : "";
  const allowedLicenses = /(cc-by|cc by|cc0|public domain|pd)/i;

  for (const rawQuery of queries) {
    if (!rawQuery) continue;
    const searchUrl =
      `https://commons.wikimedia.org/w/api.php?action=query` +
      `&generator=search&gsrsearch=${encodeURIComponent(`filetype:bitmap ${rawQuery}`)}` +
      `&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1200&format=json&origin=*`;

    try {
      const res = await fetch(searchUrl, {
        headers: { "User-Agent": "TheSilkRoadWire-EditorialBot/1.0 (https://silkroadwire.com)" },
      });
      if (!res.ok) continue;
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {});

      for (const page of pages) {
        const info = page?.imageinfo?.[0];
        if (!info) continue;
        const imageUrl = info.thumburl || info.url;
        if (!imageUrl || existingContent.includes(imageUrl)) continue;
        if (/\.(svg|tif|tiff|pdf|djvu)$/i.test(info.url || "")) continue;

        const meta = info.extmetadata || {};
        const license = stripHtml(meta.LicenseShortName?.value || "");
        if (!allowedLicenses.test(license)) continue;

        const artist = stripHtml(meta.Artist?.value || "Wikimedia Commons");
        return {
          imageUrl,
          imageCredit: `${artist} (${license}) / Wikimedia Commons`,
        };
      }
    } catch (err) {
      console.warn(`[WARN] Photo search failed for "${rawQuery}": ${err.message}`);
    }
  }

  return { imageUrl: undefined, imageCredit: undefined };
}

async function tgApi(method, payload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("Missing TELEGRAM_BOT_TOKEN");
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`Telegram ${method} failed: ${JSON.stringify(data)}`);
  return data.result;
}

async function fetchLatestCandidates(seenUrls) {
  const candidates = [];
  for (const feed of RSS_FEEDS) {
    try {
      const parsed = await parser.parseURL(feed.url);
      for (const item of (parsed.items || []).slice(0, 6)) {
        if (!item.link || seenUrls.includes(item.link)) continue;
        candidates.push({
          outlet: feed.outlet,
          bias: feed.bias,
          title: (item.title || "").trim(),
          link: item.link.trim(),
          pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
          snippet: stripHtml(item.contentSnippet || item.content || "").slice(0, 1400),
        });
      }
    } catch (err) {
      console.warn(`[WARN] Feed failed (${feed.outlet}): ${err.message}`);
    }
  }
  return candidates.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
}

async function synthesizeOrReviseArticle(rawOrExisting, editInstruction = null) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY");

  const systemPrompt = `You are the Senior Geopolitical & Economic Editor at The Silk Road Wire (silkroadwire.com), an institutional intelligence wire covering Central Asia and the South Caucasus.
EDITORIAL SCOPE GATE:
- Accept ONLY hard geopolitics, diplomacy, trade corridors, energy, critical minerals, sovereign finance, infrastructure, security, or AI/tech policy.
- Reject entertainment, sports, celebrity news, arts/theater, or routine local lifestyle stories by returning {"skip": true, "reason": "Off-beat topic"}.
- Never use "N/A" in datelines (always use real cities like MIAMI / ASTANA). Return strictly valid JSON.`;

  const userPrompt = editInstruction
    ? `Revise this existing NewsArticle JSON according to the editor's instruction:
INSTRUCTION: "${editInstruction}"

EXISTING JSON:
${JSON.stringify(rawOrExisting, null, 2)}

Return the full updated JSON with the exact same keys.`
    : `Evaluate and transform this incoming news item into a publication-ready NewsArticle JSON object (or return {"skip": true, "reason": "..."} if off-beat):

OUTLET: ${rawOrExisting.outlet} (${rawOrExisting.bias})
HEADLINE: ${rawOrExisting.title}
URL: ${rawOrExisting.link}
DATE: ${rawOrExisting.pubDate}
TEXT: ${rawOrExisting.snippet}

Return strictly valid JSON with these exact keys:
{
  "skip": false,
  "slug": "url-safe-kebab-case-slug",
  "headline": "Punchy active-verb institutional headline (max 14 words)",
  "subheadline": "1-sentence executive summary (max 24 words)",
  "dateline": "PRIMARY CITY / SECONDARY CITY IN CAPS (never use N/A)",
  "regionSlug": "one of: kazakhstan | uzbekistan | kyrgyzstan | tajikistan | turkmenistan | eurasia-wide",
  "regionLabel": "Human readable region name",
  "topicSlug": "one of: middle-corridor | global-signal | energy-minerals | diplomacy-security",
  "topicLabel": "Human readable topic label",
  "readTime": "3 MIN READ",
  "imageQueries": [
    "Specific 2-3 word English Wikimedia search query for primary leader, ministry, or landmark (e.g. Kassym-Jomart Tokayev)",
    "Broader 2-3 word fallback query for capital or sector (e.g. Astana skyline)"
  ],
  "imageCaption": "Factual editorial caption describing the subject or location.",
  "keyFacts": ["Fact 1", "Fact 2", "Fact 3"],
  "globalSignal": "1-2 sentences on macro geopolitical/market signal.",
  "regionalImpact": "2 sentences ('So What' conclusion) on concrete operational impact for Central Asia.",
  "body": [
    "Paragraph 1: Hard news lead.",
    "Paragraph 2: Commercial or diplomatic mechanics.",
    "Paragraph 3: Regional multi-vector context.",
    "Paragraph 4: The Bottom Line for Eurasia — sharp editorial 'so what' conclusion."
  ]
}`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.25,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!res.ok) throw new Error(`OpenAI API error: ${await res.text()}`);
  const data = await res.json();
  const parsed = JSON.parse(data.choices[0].message.content);

  if (parsed.skip) return { skip: true, reason: parsed.reason };
  if (editInstruction) return { ...rawOrExisting, ...parsed };

  const photo = await fetchDynamicPhoto([
    ...(parsed.imageQueries || []),
    parsed.regionLabel,
  ]);

  return {
    id: `wire-${Date.now()}`,
    slug: parsed.slug,
    headline: parsed.headline,
    subheadline: parsed.subheadline,
    dateline: parsed.dateline,
    regionSlug: parsed.regionSlug,
    regionLabel: parsed.regionLabel,
    topicSlug: parsed.topicSlug,
    topicLabel: parsed.topicLabel,
    publishedAt: formatEstTimestamp(rawOrExisting.pubDate),
    readTime: parsed.readTime || "3 MIN READ",
    ...(photo.imageUrl
      ? {
          imageUrl: photo.imageUrl,
          imageCaption: parsed.imageCaption || `${parsed.dateline} — The Silk Road Wire.`,
          imageCredit: photo.imageCredit,
        }
      : {}),
    isBreaking: true,
    isLeadHero: true,
    keyFacts: parsed.keyFacts || [],
    globalSignal: parsed.globalSignal || "",
    regionalImpact: parsed.regionalImpact || "",
    body: parsed.body || [],
    sources: [
      {
        outlet: rawOrExisting.outlet,
        title: rawOrExisting.title,
        url: rawOrExisting.link,
        regionBias: rawOrExisting.bias,
      },
    ],
  };
}

async function sendDraftForApproval(article) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const factsText = article.keyFacts.map((f) => `• ${f}`).join("\n");
  const bodyText = article.body.join("\n\n");

  const previewText = [
    `📝 DRAFT READY FOR APPROVAL`,
    `📍 ${article.dateline} | ${article.topicLabel}`,
    `🖼️ Photo: ${article.imageUrl ? article.imageCredit : "Text-only card (no duplicate stock)"}`,
    ``,
    `📰 ${article.headline.toUpperCase()}`,
    `${article.subheadline}`,
    ``,
    `🔑 KEY FACTS:`,
    factsText,
    ``,
    `🌐 GLOBAL SIGNAL:`,
    article.globalSignal,
    ``,
    `🧭 SO WHAT (REGIONAL IMPACT):`,
    article.regionalImpact,
    ``,
    `📄 FULL TEXT:`,
    bodyText,
    ``,
    `📎 Source: ${article.sources[0]?.url || ""}`,
  ].join("\n").slice(0, 4000);

  const sentMsg = await tgApi("sendMessage", {
    chat_id: chatId,
    text: previewText,
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Approve & Publish", callback_data: `approve:${article.id}` },
          { text: "✏️ Edit Draft", callback_data: `edit:${article.id}` },
          { text: "❌ Reject", callback_data: `reject:${article.id}` },
        ],
      ],
    },
  });

  const drafts = readJson(DRAFTS_FILE, {});
  drafts[article.id] = { article, messageId: sentMsg.message_id, awaitingEdit: false };
  writeJson(DRAFTS_FILE, drafts);
}

function publishAndDeploy(article) {
  let fileContent = fs.readFileSync(ARTICLES_FILE, "utf8");
  fileContent = fileContent
    .replace(/isBreaking:\s*true/g, "isBreaking: false")
    .replace(/isLeadHero:\s*true/g, "isLeadHero: false");

  const marker = "export const ARTICLES: NewsArticle[] = [";
  const markerIdx = fileContent.indexOf(marker);
  if (markerIdx === -1) throw new Error("ARTICLES array not found in src/data/articles.ts");

  const serialized = JSON.stringify(article, null, 2)
    .split("\n")
    .map((line) => "  " + line)
    .join("\n");

  const updated =
    fileContent.slice(0, markerIdx + marker.length) +
    "\n" +
    serialized +
    ",\n" +
    fileContent.slice(markerIdx + marker.length);

  fs.writeFileSync(ARTICLES_FILE, updated, "utf8");

  try {
    execSync(`git add src/data/articles.ts`, { stdio: "inherit" });
    execSync(`git commit -m "news: publish ${article.slug}"`, { stdio: "inherit" });
    execSync(`git push origin main`, { stdio: "inherit" });
    return true;
  } catch (err) {
    console.warn("[WARN] Saved to src/data/articles.ts, but git push failed:", err.message);
    return false;
  }
}

async function startTelegramListener() {
  const chatId = String(process.env.TELEGRAM_CHAT_ID);
  let offset = fs.existsSync(OFFSET_FILE) ? Number(fs.readFileSync(OFFSET_FILE, "utf8")) : 0;

  console.log("Listening for Telegram button taps & edit replies... (Press Ctrl+C to stop)");

  while (true) {
    try {
      const updates = await tgApi("getUpdates", { offset, timeout: 25 });
      for (const u of updates) {
        offset = u.update_id + 1;
        fs.writeFileSync(OFFSET_FILE, String(offset));

        if (u.callback_query && String(u.callback_query.message.chat.id) === chatId) {
          const [action, draftId] = u.callback_query.data.split(":");
          const drafts = readJson(DRAFTS_FILE, {});
          const entry = drafts[draftId];

          await tgApi("answerCallbackQuery", { callback_query_id: u.callback_query.id });

          if (!entry) {
            await tgApi("sendMessage", { chat_id: chatId, text: "⚠️ Draft expired or already processed." });
            continue;
          }

          if (action === "approve") {
            const pushed = publishAndDeploy(entry.article);
            delete drafts[draftId];
            writeJson(DRAFTS_FILE, drafts);

            await tgApi("sendMessage", {
              chat_id: chatId,
              text: pushed
                ? `🚀 LIVE DEPLOY TRIGGERED!\n\nPublished & pushed to GitHub:\nhttps://silkroadwire.com/news/${entry.article.slug}`
                : `✅ Saved to src/data/articles.ts (run git push manually to deploy):\n/news/${entry.article.slug}`,
            });
          } else if (action === "edit") {
            entry.awaitingEdit = true;
            writeJson(DRAFTS_FILE, drafts);
            await tgApi("sendMessage", {
              chat_id: chatId,
              text: `✏️ Reply with your edit instructions for "${entry.article.headline}":`,
            });
          } else if (action === "reject") {
            delete drafts[draftId];
            writeJson(DRAFTS_FILE, drafts);
            await tgApi("sendMessage", { chat_id: chatId, text: "🗑️ Draft rejected and discarded." });
          }
        }

        if (u.message?.text && String(u.message.chat.id) === chatId) {
          const drafts = readJson(DRAFTS_FILE, {});
          const editingId = Object.keys(drafts).find((id) => drafts[id].awaitingEdit);
          if (editingId) {
            const entry = drafts[editingId];
            await tgApi("sendMessage", { chat_id: chatId, text: "⏳ Revising draft with AI..." });
            const revised = await synthesizeOrReviseArticle(entry.article, u.message.text);
            delete drafts[editingId];
            writeJson(DRAFTS_FILE, drafts);
            await sendDraftForApproval(revised);
          }
        }
      }
    } catch (err) {
      console.error("[Listener Error]", err.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function main() {
  const mode = process.argv[2];

  if (mode === "listen") {
    await startTelegramListener();
    return;
  }

  console.log("Scanning RSS feeds for geopolitical & economic stories...");
  const seenUrls = readJson(STATE_FILE, []);
  const candidates = await fetchLatestCandidates(seenUrls);

  if (candidates.length === 0) {
    console.log("No unseen articles found.");
    return;
  }

  for (const item of candidates) {
    seenUrls.push(item.link);
    console.log(`Evaluating: [${item.outlet}] ${item.title}`);
    const draft = await synthesizeOrReviseArticle(item);

    if (draft.skip) {
      console.log(`Skipped (${draft.reason}): ${item.title}`);
      continue;
    }

    await sendDraftForApproval(draft);
    console.log("Draft sent to Telegram WITH Approve / Edit / Reject buttons.");
    break;
  }

  writeJson(STATE_FILE, seenUrls);
}

main().catch((err) => {
  console.error("Crawler failed:", err);
  process.exit(1);
});
EOF