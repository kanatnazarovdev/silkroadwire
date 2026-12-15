import fs from "node:fs";
import path from "node:path";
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

async function getUsedSanityImageUrls() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const query = encodeURIComponent(`*[_type == "dispatch" && defined(imageUrl)].imageUrl`);
  try {
    const res = await fetch(`https://${projectId}.api.sanity.io/v2026-03-24/data/query/${dataset}?query=${query}`);
    const data = await res.json();
    return new Set(data?.result || []);
  } catch {
    return new Set();
  }
}

async function fetchDynamicPhoto(queries = []) {
  const usedUrls = await getUsedSanityImageUrls();
  const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!unsplashKey) {
    console.warn("[WARN] Missing UNSPLASH_ACCESS_KEY in .env.local");
    return { imageUrl: undefined, imageCredit: undefined };
  }

  for (const rawQuery of queries) {
    if (!rawQuery) continue;
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(rawQuery)}&orientation=landscape&content_filter=high&per_page=8`,
        {
          headers: {
            Authorization: `Client-ID ${unsplashKey}`,
            "Accept-Version": "v1",
          },
        }
      );
      if (!res.ok) continue;
      const data = await res.json();
      for (const photo of data?.results || []) {
        const imageUrl = photo?.urls?.regular;
        if (!imageUrl || usedUrls.has(imageUrl)) continue;
        const author = photo.user?.name || "Contributor";
        return {
          imageUrl,
          imageCredit: `Photo by ${author} on Unsplash`,
        };
      }
    } catch (err) {
      console.warn(`[WARN] Unsplash search failed for "${rawQuery}": ${err.message}`);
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

async function fetchFullArticleText(url, fallbackSnippet) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; TheSilkRoadWire/1.0)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return fallbackSnippet;
    const html = await res.text();
    const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => stripHtml(m[1]))
      .filter((t) => t.length > 50);
    const joined = paragraphs.join("\n\n").slice(0, 4500);
    return joined.length > fallbackSnippet.length ? joined : fallbackSnippet;
  } catch {
    return fallbackSnippet;
  }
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
TEXT: ${await fetchFullArticleText(rawOrExisting.link, rawOrExisting.snippet)}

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
  "readTime": "4 MIN READ",
  "imageQueries": [
    "2-3 word concrete Unsplash query for the specific city, landmark, or physical infrastructure (e.g. Tashkent Uzbekistan, White House Washington, cargo freight train, oil pipeline). Return [] if the story is purely abstract diplomacy/policy where stock photos look generic."
  ],
  "imageCaption": "Honest archival caption describing the city or infrastructure shown (e.g. Tashkent, Uzbekistan — File photo). NEVER claim a stock photo depicts specific leaders signing an agreement.",
  "keyFacts": ["Fact 1", "Fact 2", "Fact 3"],
  "globalSignal": "1-2 sentences on macro geopolitical/market signal.",
  "regionalImpact": "2 sentences ('So What' conclusion) on concrete operational impact for Central Asia.",
  "body": [
    "Paragraph 1 (70-90 words): Hard news lead with exact names, titles, venue, date, and concrete agreement/figures.",
    "Paragraph 2 (75-95 words): Specific commercial, legal, or infrastructure mechanics (routes, capital commitments, timelines, sectors).",
    "Paragraph 3 (75-95 words): Key quotes or official positions from principals, stripping out diplomatic fluff.",
    "Paragraph 4 (75-95 words): Corridor & market context — how this connects to Middle Corridor transit, energy/minerals, or regional trade flows.",
    "Paragraph 5 (70-90 words): Counterparty & geopolitical balance (Washington, Beijing, Moscow, Brussels, Ankara, or Gulf capital).",
    "Paragraph 6 (60-80 words): The Bottom Line for Eurasia — concrete operational takeaway for investors, logistics operators, and policymakers (do not repeat Global Signal or Regional Outlook)."
  ]
}`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o",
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
    `🖼️ Photo: ${article.imageUrl ? `${article.imageCredit}\n${article.imageUrl}` : "Text-only card (no duplicate stock)"}`,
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
    disable_web_page_preview: false,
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

async function publishToSanity(article) {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://silkroadwire.com";

  if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN in .env.local");

  const doc = {
    _id: article.id,
    _type: "dispatch",
    headline: article.headline,
    slug: { _type: "slug", current: article.slug },
    subheadline: article.subheadline,
    dateline: article.dateline,
    regionSlug: article.regionSlug,
    regionLabel: article.regionLabel,
    region: { _type: "reference", _ref: `region-${article.regionSlug}` },
    topicSlug: article.topicSlug,
    topicLabel: article.topicLabel,
    topic: { _type: "reference", _ref: `topic-${article.topicSlug}` },
    publishedAt: article.publishedAt,
    readTime: article.readTime,
    ...(article.imageUrl
      ? {
          imageUrl: article.imageUrl,
          imageCaption: article.imageCaption,
          imageCredit: article.imageCredit,
        }
      : {}),
    isBreaking: Boolean(article.isBreaking),
    isLeadHero: Boolean(article.isLeadHero),
    keyFacts: article.keyFacts,
    globalSignal: article.globalSignal,
    regionalImpact: article.regionalImpact,
    body: article.body,
    sources: (article.sources || []).map((s, idx) => ({
      _key: `src-${idx}`,
      outlet: s.outlet,
      title: s.title,
      url: s.url,
      regionBias: s.regionBias,
    })),
  };

  const res = await fetch(
    `https://${projectId}.api.sanity.io/v2026-03-24/data/mutate/${dataset}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mutations: [{ createOrReplace: doc }] }),
    }
  );

  if (!res.ok) throw new Error(`Sanity publish failed: ${await res.text()}`);

  await fetch(`${siteUrl}/api/revalidate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-revalidate-secret": process.env.REVALIDATE_SECRET || "",
    },
    body: JSON.stringify({ tag: "articles" }),
  }).catch(() => {});

  return true;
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
            await publishToSanity(entry.article);
            delete drafts[draftId];
            writeJson(DRAFTS_FILE, drafts);

            await tgApi("sendMessage", {
              chat_id: chatId,
              text: `🚀 PUBLISHED TO SANITY!\n\nLive at:\nhttps://silkroadwire.com/news/${entry.article.slug}`,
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
            let revised;
            const txt = u.message.text.trim();
            if (/^no photo$/i.test(txt)) {
              revised = { ...entry.article, imageUrl: undefined, imageCaption: undefined, imageCredit: undefined };
            } else if (/^photo:\s*https?:\/\//i.test(txt)) {
              const customUrl = txt.replace(/^photo:\s*/i, "").trim();
              revised = { ...entry.article, imageUrl: customUrl, imageCredit: "Official Press Release" };
            } else {
              revised = await synthesizeOrReviseArticle(entry.article, txt);
            }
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
