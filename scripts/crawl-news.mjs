import fs from "node:fs";
import path from "node:path";
import Parser from "rss-parser";

const parser = new Parser({
  timeout: 14000,
  headers: {
    "User-Agent": "TheSilkRoadWire-EditorialBot/1.0 (https://silkroadwire.com; editorial@silkroadwire.com)",
  },
});

const RSS_FEEDS = [
  // Local & Regional Central Asian Outlets
  { outlet: "Gazeta.uz (English)", url: "https://www.gazeta.uz/en/rss/", bias: "Local Domestic (Uzbekistan)", tier: "local" },
  { outlet: "Astana Times", url: "https://astanatimes.com/feed/", bias: "Local Domestic (Kazakhstan)", tier: "local" },
  { outlet: "24.kg (English)", url: "https://24.kg/english/rss/", bias: "Local Domestic (Kyrgyzstan)", tier: "local" },
  { outlet: "The Times of Central Asia", url: "https://timesca.com/feed/", bias: "Regional Wire", tier: "local" },
  { outlet: "Eurasianet", url: "https://eurasianet.org/feed", bias: "Regional Specialist", tier: "local" },
  { outlet: "The Diplomat (Central Asia)", url: "https://thediplomat.com/regions/central-asia/feed/", bias: "Regional Policy", tier: "local" },
  { outlet: "RFE/RL Central Asia", url: "https://www.rferl.org/api/z-pqpiev-qpp", bias: "International Regional", tier: "local" },

  // Global & Institutional Wires (The Guardian, Bloomberg, Reuters)
  { outlet: "The Guardian (Central & South Asia)", url: "https://www.theguardian.com/world/south-and-central-asia/rss", bias: "Global Editorial (UK)", tier: "global" },
  { outlet: "The Guardian (World)", url: "https://www.theguardian.com/world/rss", bias: "Global Macro (UK)", tier: "global" },
  { outlet: "Bloomberg (Central Asia Wire)", url: "https://news.google.com/rss/search?q=site:bloomberg.com+(%22Central+Asia%22+OR+Kazakhstan+OR+Uzbekistan+OR+%22Middle+Corridor%22)&hl=en-US&gl=US&ceid=US:en", bias: "Global Markets (US)", tier: "global" },
  { outlet: "Reuters (Central Asia Wire)", url: "https://news.google.com/rss/search?q=site:reuters.com+(%22Central+Asia%22+OR+Kazakhstan+OR+Uzbekistan+OR+Kyrgyzstan)&hl=en-US&gl=US&ceid=US:en", bias: "Global Institutional Wire", tier: "global" },
];

const MAX_DRAFTS_PER_RUN = 1;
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

function extractKeywords(title = "") {
  const stop = new Set(["the", "and", "for", "with", "from", "into", "amid", "after", "over", "says", "new", "asia", "central", "kazakhstan", "uzbekistan", "kyrgyzstan", "tajikistan", "turkmenistan", "that", "this", "will", "have", "what", "expect"]);
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stop.has(w))
  );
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

async function mirrorToSanityCdn(imageUrl) {
  if (!imageUrl || imageUrl.includes("cdn.sanity.io")) return imageUrl;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) return imageUrl;
  try {
    const imgRes = await fetch(imageUrl, {
      headers: { "User-Agent": "TheSilkRoadWire/1.0 (https://silkroadwire.com)" },
    });
    if (!imgRes.ok) return imageUrl;
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    const contentType = imgRes.headers.get("content-type") || "image/jpeg";
    const upRes = await fetch(
      `https://${projectId}.api.sanity.io/v2026-03-24/assets/images/${dataset}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": contentType },
        body: buffer,
      }
    );
    if (!upRes.ok) return imageUrl;
    const data = await upRes.json();
    return data?.document?.url || imageUrl;
  } catch {
    return imageUrl;
  }
}

async function fetchWikimediaLeaderPhoto(leaderQueries = [], usedUrls = new Set()) {
  const blockedNames = ["putin", "lukashenko", "lavrov", "medvedev", "caricature", "logo", "flag_of", "map"];
  for (const q of leaderQueries) {
    if (!q || q.trim().split(/\s+/).length < 2) continue;
    const requiredTokens = q.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
    try {
      const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`"${q}" filetype:bitmap`)}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1200&format=json&origin=*`;
      const res = await fetch(apiUrl, {
        headers: { "User-Agent": "TheSilkRoadWire/1.0 (https://silkroadwire.com)" },
      });
      if (!res.ok) continue;
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {});
      for (const page of pages) {
        const titleLower = (page?.title || "").toLowerCase();
        if (blockedNames.some((b) => titleLower.includes(b))) continue;
        if (!requiredTokens.every((tok) => titleLower.includes(tok))) continue;
        const info = page?.imageinfo?.[0];
        const thumbUrl = info?.thumburl || info?.url;
        if (!thumbUrl || usedUrls.has(thumbUrl)) continue;
        if (/\.svg$|\.tif$/i.test(thumbUrl)) continue;
        const rawArtist = info?.extmetadata?.Artist?.value || "Wikimedia Commons";
        const cleanArtist = stripHtml(rawArtist).slice(0, 60);
        const license = info?.extmetadata?.LicenseShortName?.value || "CC";
        return {
          imageUrl: thumbUrl,
          imageCredit: `Photo: ${cleanArtist} / Wikimedia Commons (${license})`,
        };
      }
    } catch {}
  }
  return null;
}

async function fetchDynamicPhoto(queries = [], leaderQueries = []) {
  const usedUrls = await getUsedSanityImageUrls();
  const wikiPhoto = await fetchWikimediaLeaderPhoto(leaderQueries, usedUrls);
  if (wikiPhoto) return wikiPhoto;
  const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!unsplashKey) return { imageUrl: undefined, imageCredit: undefined };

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
  const allItems = [];
  for (const feed of RSS_FEEDS) {
    try {
      const parsed = await parser.parseURL(feed.url);
      for (const item of (parsed.items || []).slice(0, 12)) {
        if (!item.link) continue;
        allItems.push({
          outlet: feed.outlet,
          bias: feed.bias,
          tier: feed.tier,
          title: (item.title || "").trim(),
          link: item.link.trim(),
          pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
          snippet: stripHtml(item.contentSnippet || item.content || "").slice(0, 1600),
          keywords: extractKeywords(item.title || ""),
          unseen: !seenUrls.includes(item.link.trim()),
        });
      }
    } catch (err) {
      console.warn(`[WARN] Feed failed (${feed.outlet}): ${err.message}`);
    }
  }

  // Group unseen items with corroborating global + local coverage on the same story
  const unseenItems = allItems
    .filter((i) => i.unseen)
    .sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  const clusters = [];
  const clusteredLinks = new Set();

  for (const lead of unseenItems) {
    if (clusteredLinks.has(lead.link)) continue;
    clusteredLinks.add(lead.link);

    const corroborating = allItems.filter((other) => {
      if (other.link === lead.link || other.outlet === lead.outlet) return false;
      let overlap = 0;
      for (const kw of lead.keywords) {
        if (other.keywords.has(kw)) overlap++;
      }
      return overlap >= 2;
    }).slice(0, 4);

    for (const c of corroborating) clusteredLinks.add(c.link);

    // Grab top 3 global macro headlines (Guardian/Bloomberg/Reuters) as global backdrop
    const globalBackdrop = allItems
      .filter((g) => g.tier === "global")
      .slice(0, 4)
      .map((g) => `[${g.outlet}] ${g.title}`);

    clusters.push({
      lead,
      corroborating,
      globalBackdrop,
      hasCrossTierMatch:
        lead.tier !== (corroborating[0]?.tier || lead.tier),
    });
  }

  // Prioritize stories corroborated across both local Central Asian and global outlets
  return clusters.sort((a, b) => {
    const scoreA = a.corroborating.length * 2 + (a.hasCrossTierMatch ? 5 : 0);
    const scoreB = b.corroborating.length * 2 + (b.hasCrossTierMatch ? 5 : 0);
    return scoreB - scoreA;
  });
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

async function synthesizeOrReviseArticle(clusterOrExisting, editInstruction = null) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY");

  const systemPrompt = `You are the Senior Geopolitical & Economic Editor at The Silk Road Wire (silkroadwire.com), an institutional intelligence wire covering Central Asia and the South Caucasus.
EDITORIAL MANDATE:
- Accept ONLY hard geopolitics, diplomacy, trade corridors, energy, critical minerals, sovereign finance, infrastructure, security, or AI/tech policy relevant to Central Asia / Eurasia.
- Reject entertainment, sports, celebrity news, arts, or non-Eurasian local crime/weather by returning {"skip": true, "reason": "Off-beat or outside regional scope"}.
- Synthesize BOTH global market/editorial framing (Bloomberg, Reuters, The Guardian) AND Central Asian domestic reporting (Gazeta.uz, Astana Times, 24.kg, Eurasianet).
- Deliver a sharp, concise "So What" conclusion explaining what global macro developments mean operationally for Central Asia.
- Never use "N/A" in datelines. Return strictly valid JSON.`;

  let userPrompt;
  if (editInstruction) {
    userPrompt = `Revise this existing NewsArticle JSON according to the editor's instruction:
INSTRUCTION: "${editInstruction}"

EXISTING JSON:
${JSON.stringify(clusterOrExisting, null, 2)}

Return the full updated JSON with the exact same keys.`;
  } else {
    const { lead, corroborating, globalBackdrop } = clusterOrExisting;
    const leadText = await fetchFullArticleText(lead.link, lead.snippet);
    const extraSourcesText = await Promise.all(
      corroborating.map(async (c, i) => {
        const text = await fetchFullArticleText(c.link, c.snippet);
        return `CORROBORATING SOURCE ${i + 1} [${c.outlet} | ${c.bias}]:\nHEADLINE: ${c.title}\nURL: ${c.link}\nTEXT: ${text.slice(0, 2000)}`;
      })
    );

    userPrompt = `Synthesize this story into an institutional NewsArticle JSON object (or return {"skip": true, "reason": "..."} if off-beat):

PRIMARY SOURCE [${lead.outlet} | ${lead.bias}]:
HEADLINE: ${lead.title}
URL: ${lead.link}
DATE: ${lead.pubDate}
TEXT: ${leadText}

${extraSourcesText.length > 0 ? extraSourcesText.join("\n\n") : "NO DIRECT CORROBORATING SOURCE — contrast with the global macro backdrop below."}

CURRENT GLOBAL MACRO BACKDROP (The Guardian / Bloomberg / Reuters):
${globalBackdrop.join("\n")}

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
  "leaderQueries": [
    "Exact full first-and-last names of primary Central Asian or US leaders featured in the headline (e.g. Shavkat Mirziyoyev, Kassym-Jomart Tokayev, Sadyr Japarov). NEVER output generic terms like G20 summit or Armenia. Return [] if no specific leader is central."
  ],
  "imageQueries": [
    "2-3 word concrete Unsplash query for the specific city, landmark, or physical infrastructure (e.g. Tashkent Uzbekistan, Almaty Kazakhstan, cargo freight train, oil pipeline). Return [] if purely abstract diplomacy."
  ],
  "imageCaption": "Honest archival caption describing the city or infrastructure shown. NEVER claim a stock photo depicts specific leaders signing an agreement.",
  "keyFacts": ["Fact 1 with concrete figures/actors", "Fact 2", "Fact 3"],
  "globalSignal": "1-2 sentences contrasting Western/global outlet framing (Bloomberg/Guardian/Reuters) with Central Asian domestic priorities.",
  "regionalImpact": "Concise 2-sentence 'So What' verdict on what this means for Central Asian capital flows, transit corridors, or geopolitical leverage.",
  "body": [
    "Paragraph 1 (70-90 words): Hard news lead with exact names, titles, venue, date, and concrete agreement/figures.",
    "Paragraph 2 (75-95 words): Commercial, legal, or infrastructure mechanics (routes, capital commitments, timelines, sectors).",
    "Paragraph 3 (75-95 words): Global vs. Local Framing — how Bloomberg/Guardian/Reuters frame the macro risk versus how Tashkent/Astana/Bishkek outlets frame domestic gains.",
    "Paragraph 4 (75-95 words): Corridor & market context — impact on Middle Corridor transit, energy/minerals, or regional supply chains.",
    "Paragraph 5 (70-90 words): Great-power balance (Washington, Beijing, Moscow, Brussels, Ankara, or Gulf investors).",
    "Paragraph 6 (55-75 words): The Bottom Line for Eurasia — crisp, non-repetitive 'So What' takeaway for investors and policymakers."
  ]
}`;
  }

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
  if (editInstruction) return { ...clusterOrExisting, ...parsed };

  const { lead, corroborating } = clusterOrExisting;
  const photo = await fetchDynamicPhoto([...(parsed.imageQueries || []), parsed.regionLabel], parsed.leaderQueries || []);

  const allSources = [lead, ...corroborating].map((s) => ({
    outlet: s.outlet,
    title: s.title,
    url: s.link,
    regionBias: s.bias,
  }));

  return {
    id: `wire-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    slug: parsed.slug,
    headline: parsed.headline,
    subheadline: parsed.subheadline,
    dateline: parsed.dateline,
    regionSlug: parsed.regionSlug,
    regionLabel: parsed.regionLabel,
    topicSlug: parsed.topicSlug,
    topicLabel: parsed.topicLabel,
    publishedAt: formatEstTimestamp(lead.pubDate),
    readTime: parsed.readTime || "4 MIN READ",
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
    sources: allSources,
  };
}

async function sendDraftForApproval(article) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const factsText = article.keyFacts.map((f) => `• ${f}`).join("\n");
  const sourcesList = (article.sources || [])
    .map((s) => `• ${s.outlet} (${s.regionBias}): ${s.url}`)
    .join("\n");
  const bodyPreview = article.body.slice(0, 3).join("\n\n");

  const previewText = [
    `📝 DRAFT READY (${article.sources.length} SOURCES)`,
    `📍 ${article.dateline} | ${article.topicLabel}`,
    `🖼️ Photo: ${article.imageUrl ? `${article.imageCredit}\n${article.imageUrl}` : "Text-only card"}`,
    ``,
    `📰 ${article.headline.toUpperCase()}`,
    `${article.subheadline}`,
    ``,
    `🔑 KEY FACTS:`,
    factsText,
    ``,
    `🌐 GLOBAL vs. LOCAL SIGNAL:`,
    article.globalSignal,
    ``,
    `🧭 SO WHAT (REGIONAL VERDICT):`,
    article.regionalImpact,
    ``,
    `📄 LEAD EXCERPT (${article.body.length} paragraphs total):`,
    bodyPreview,
    ``,
    `📎 SOURCES:`,
    sourcesList,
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
              text: `✏️ Reply with edit instructions (or "no photo" / "photo: https://...") for "${entry.article.headline}":`,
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
              const hostedUrl = await mirrorToSanityCdn(customUrl);
              revised = { ...entry.article, imageUrl: hostedUrl, imageCredit: "Official Press Service" };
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

  console.log("Scanning 11 global & Central Asian feeds for comparative intelligence...");
  const seenUrls = readJson(STATE_FILE, []);
  const clusters = await fetchLatestCandidates(seenUrls);

  if (clusters.length === 0) {
    console.log("No unseen articles found.");
    return;
  }

  let sentCount = 0;
  for (const cluster of clusters) {
    if (sentCount >= MAX_DRAFTS_PER_RUN) break;

    seenUrls.push(cluster.lead.link);
    for (const c of cluster.corroborating) seenUrls.push(c.link);

    console.log(
      `Evaluating [${cluster.lead.outlet}${cluster.corroborating.length ? ` + ${cluster.corroborating.length} corroborating` : ""}]: ${cluster.lead.title}`
    );

    const draft = await synthesizeOrReviseArticle(cluster);
    if (draft.skip) {
      console.log(`Skipped (${draft.reason}): ${cluster.lead.title}`);
      continue;
    }

    await sendDraftForApproval(draft);
    sentCount++;
    console.log(`Draft ${sentCount}/${MAX_DRAFTS_PER_RUN} sent to Telegram.`);
  }

  writeJson(STATE_FILE, seenUrls);
}

main().catch((err) => {
  console.error("Crawler failed:", err);
  process.exit(1);
});
