import fs from "node:fs";
import path from "node:path";
import Parser from "rss-parser";

const parser = new Parser({
  timeout: 14000,
  customFields: {
    item: [
      ["media:content", "mediaContent", { keepArray: true }],
      ["media:thumbnail", "mediaThumbnail"],
    ],
  },
  headers: {
    "User-Agent": "TheSilkRoadWire-EditorialBot/1.0 (https://silkroadwire.com; editorial@silkroadwire.com)",
  },
});

const RSS_FEEDS = [
  // Local & Regional Central Asian Outlets (Rich source of official summit & infrastructure photos)
  { outlet: "Gazeta.uz (English)", url: "https://www.gazeta.uz/en/rss/", bias: "Local Domestic (Uzbekistan)", tier: "local" },
  { outlet: "Astana Times", url: "https://astanatimes.com/feed/", bias: "Local Domestic (Kazakhstan)", tier: "local" },
  { outlet: "24.kg (English)", url: "https://24.kg/english/rss/", bias: "Local Domestic (Kyrgyzstan)", tier: "local" },
  { outlet: "The Times of Central Asia", url: "https://timesca.com/feed/", bias: "Regional Wire", tier: "local" },
  { outlet: "Eurasianet", url: "https://eurasianet.org/rss.xml", bias: "Regional Specialist", tier: "local" },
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

const BANNED_AI_PATTERNS = [
  /\bunderscores?\b/i,
  /\bhighlights?\b/i,
  /\bpoised to\b/i,
  /\bpivotal\b/i,
  /\btapestry\b/i,
  /\bdelve\b/i,
  /\blandscape\b/i,
  /\btestament to\b/i,
  /\bkey takeaway\b/i,
  /\bpolicymakers should\b/i,
  /\bmoreover,\b/i,
  /\bfurthermore,\b/i,
  /\badditionally,\b/i,
  /\bin contrast,\b/i,
  /\bagainst this backdrop\b/i,
  /\bmarks a significant\b/i,
  /\bmay\s+(?:enhance|boost|increase|strengthen|attract)\b/i,
  /\bcould\s+(?:enhance|boost|increase|strengthen|attract|significantly)\b/i,
  /\bpotentially\b/i,
  /\bGlobal\s+(?:media|markets|sports markets)\s+focus\s+on\b/i,
];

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
  const stop = new Set([
    "the", "and", "for", "with", "from", "into", "amid", "after", "over", "says",
    "new", "asia", "central", "kazakhstan", "uzbekistan", "kyrgyzstan",
    "tajikistan", "turkmenistan", "that", "this", "will", "have", "what", "expect"
  ]);
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stop.has(w))
  );
}

function isValidEditorialImageUrl(url = "") {
  if (!url || !/^https?:\/\//i.test(url)) return false;
  const lower = url.toLowerCase();
  const blockedPatterns = [
    "news.google.com",
    "googleusercontent.com",
    "gstatic.com",
    "logo",
    "favicon",
    "avatar",
    "icon",
    "placeholder",
    "default-share",
    "1x1",
    ".svg",
    ".gif",
  ];
  return !blockedPatterns.some((p) => lower.includes(p));
}

function extractVerifiedPressPhoto(html = "", baseUrl = "") {
  const safePrPatterns = [
    /press\s*service/i,
    /akorda/i,
    /president\.uz/i,
    /gov\.kz/i,
    /ministry/i,
    /administration\s+of\s+the\s+president/i,
    /cabinet\s+of\s+ministers/i,
    /silkroad\s+innovation\s+hub/i,
    /astana\s+hub/i,
    /it\s+park/i,
    /ufc|tko\s+group/i,
    /ebrd|asian\s+development\s+bank|world\s+bank/i,
    /kazmunaygas|uzbekneftegaz|samruk-kazyna/i,
    / пресс-служба/i,
  ];

  const blockedAgencyPatterns = [
    /reuters/i,
    /getty/i,
    /afp|agence\s+france/i,
    /associated\s+press|\bap\b/i,
    /tass|ria\s+novosti|sputnik/i,
    /kazinform|kabar|trend\.az/i,
    /shutterstock|alamy|istock|epa/i,
  ];

  // Look for <figure> blocks pairing an <img> with a <figcaption>
  const figureMatches = [...html.matchAll(/<figure[^>]*>([\s\S]*?)<\/figure>/gi)];
  for (const fig of figureMatches) {
    const block = fig[1];
    const imgMatch = block.match(/<img[^>]+(?:src|data-src)=["']([^"']+)["']/i);
    const capMatch = block.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i);
    if (!imgMatch?.[1] || !capMatch?.[1]) continue;

    const captionText = stripHtml(capMatch[1]);
    if (blockedAgencyPatterns.some((rx) => rx.test(captionText))) continue;
    if (!safePrPatterns.some((rx) => rx.test(captionText))) continue;

    try {
      const resolvedUrl = new URL(imgMatch[1].trim(), baseUrl).href;
      if (!isValidEditorialImageUrl(resolvedUrl)) continue;

      // Extract clean credit portion (e.g., "Photo: Press Service of the Ministry...")
      const creditMatch = captionText.match(/(?:Photo|Image|Credit)\s*:\s*([^.|\n]+)/i);
      const cleanCredit = creditMatch
        ? `Photo: ${creditMatch[1].trim()}`
        : `Photo: ${captionText.slice(0, 75)}`;

      return { imageUrl: resolvedUrl, imageCredit: cleanCredit };
    } catch {}
  }

  // Also allow direct official presidential/ministry domains in og:image
  const ogMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
  if (ogMatch?.[1]) {
    try {
      const resolved = new URL(ogMatch[1].trim(), baseUrl).href;
      if (/^https?:\/\/(www\.)?(akorda\.kz|president\.uz|gov\.kz|primeminister\.kz)/i.test(resolved)) {
        return { imageUrl: resolved, imageCredit: "Photo: Official Presidential Press Service" };
      }
    } catch {}
  }

  return null;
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
  if (!imageUrl) return null;
  if (imageUrl.includes("cdn.sanity.io")) return imageUrl;

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) return imageUrl;

  try {
    const imgRes = await fetch(imageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TheSilkRoadWire/1.0; +https://silkroadwire.com)",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!imgRes.ok) return null;

    const contentType = imgRes.headers.get("content-type") || "image/jpeg";
    if (!contentType.startsWith("image/")) return null;

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    if (buffer.byteLength < 18000) return null;

    const upRes = await fetch(
      `https://${projectId}.api.sanity.io/v2026-03-24/assets/images/${dataset}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": contentType,
        },
        body: buffer,
      }
    );
    if (!upRes.ok) return null;
    const data = await upRes.json();
    return data?.document?.url || null;
  } catch {
    return null;
  }
}

async function fetchSourceArticlePhoto(sourceCandidates = []) {
  for (const src of sourceCandidates) {
    if (!src?.verifiedPrPhoto?.imageUrl) continue;
    const hostedUrl = await mirrorToSanityCdn(src.verifiedPrPhoto.imageUrl);
    if (hostedUrl) {
      return {
        imageUrl: hostedUrl,
        imageCredit: src.verifiedPrPhoto.imageCredit,
        isRealEventPhoto: true,
      };
    }
  }
  return null;
}

async function fetchWikimediaLeaderPhoto(leaderQueries = [], usedUrls = new Set()) {
  const blockedNames = ["putin", "lukashenko", "lavrov", "medvedev", "caricature", "logo", "flag_of", "map"];
  for (const q of leaderQueries) {
    if (!q || q.trim().split(/\s+/).length < 2) continue;
    const requiredTokens = q.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
    try {
      const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`"${q}" filetype:bitmap`)}&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|timestamp|extmetadata&iiurlwidth=1200&format=json&origin=*`;
      const res = await fetch(apiUrl, {
        headers: { "User-Agent": "TheSilkRoadWire/1.0 (https://silkroadwire.com)" },
      });
      if (!res.ok) continue;
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {}).sort((a, b) => {
        const tA = a?.imageinfo?.[0]?.timestamp || "";
        const tB = b?.imageinfo?.[0]?.timestamp || "";
        return tB.localeCompare(tA);
      });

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
          isRealEventPhoto: false,
        };
      }
    } catch {}
  }
  return null;
}

async function fetchDynamicPhoto({ sourceCandidates = [], leaderQueries = [], imageQueries = [] }) {
  // Tier 1: Real-time event photo extracted from source news article & mirrored to Sanity CDN
  const realEventPhoto = await fetchSourceArticlePhoto(sourceCandidates);
  if (realEventPhoto) return realEventPhoto;

  // Tier 2: Verified recent Wikimedia Commons portrait of named leaders
  const usedUrls = await getUsedSanityImageUrls();
  const wikiPhoto = await fetchWikimediaLeaderPhoto(leaderQueries, usedUrls);
  if (wikiPhoto) return wikiPhoto;

  // Tier 3: Unsplash archival city/infrastructure fallback
  const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!unsplashKey) return { imageUrl: undefined, imageCredit: undefined, isRealEventPhoto: false };

  for (const rawQuery of imageQueries) {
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
          isRealEventPhoto: false,
        };
      }
    } catch (err) {
      console.warn(`[WARN] Unsplash search failed for "${rawQuery}": ${err.message}`);
    }
  }

  return { imageUrl: undefined, imageCredit: undefined, isRealEventPhoto: false };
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

async function downloadTelegramPhotoToSanity(fileId) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const fileMeta = await tgApi("getFile", { file_id: fileId });
  if (!fileMeta?.file_path) return null;
  const tgFileUrl = `https://api.telegram.org/file/bot${token}/${fileMeta.file_path}`;
  return await mirrorToSanityCdn(tgFileUrl);
}

async function fetchLatestCandidates(seenUrls) {
  const allItems = [];
  for (const feed of RSS_FEEDS) {
    try {
      const parsed = await parser.parseURL(feed.url);
      for (const item of (parsed.items || []).slice(0, 12)) {
        if (!item.link) continue;
        const rssImage =
          item.enclosure?.url ||
          item.mediaContent?.[0]?.$?.url ||
          item.mediaThumbnail?.$?.url ||
          null;

        allItems.push({
          outlet: feed.outlet,
          bias: feed.bias,
          tier: feed.tier,
          title: (item.title || "").trim(),
          link: item.link.trim(),
          pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
          snippet: stripHtml(item.contentSnippet || item.content || "").slice(0, 1600),
          rssImageUrl: isValidEditorialImageUrl(rssImage) ? rssImage : null,
          keywords: extractKeywords(item.title || ""),
          unseen: !seenUrls.includes(item.link.trim()),
        });
      }
    } catch (err) {
      console.warn(`[WARN] Feed failed (${feed.outlet}): ${err.message}`);
    }
  }

  const eurasiaRx = /\b(central asia|kazakh|uzbek|kyrgyz|tajik|turkmen|astana|tashkent|bishkek|dushanbe|ashgabat|caucasus|azerbaijan|baku|armenia|georgia|silk road|middle corridor|caspian|eurasia|sco|shanghai cooperation)\b/i;
  const unseenItems = allItems
    .filter((i) => i.unseen && (i.tier === "local" || eurasiaRx.test(i.title + " " + i.snippet)))
    .sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  const clusters = [];
  const clusteredLinks = new Set();

  for (const lead of unseenItems) {
    if (clusteredLinks.has(lead.link)) continue;
    clusteredLinks.add(lead.link);

    const corroborating = allItems
      .filter((other) => {
        if (other.link === lead.link || other.outlet === lead.outlet) return false;
        let overlap = 0;
        for (const kw of lead.keywords) {
          if (other.keywords.has(kw)) overlap++;
        }
        return overlap >= 2;
      })
      .slice(0, 4);

    for (const c of corroborating) clusteredLinks.add(c.link);

    const globalBackdrop = allItems
      .filter((g) => g.tier === "global")
      .slice(0, 4)
      .map((g) => `[${g.outlet}] ${g.title}`);

    clusters.push({
      lead,
      corroborating,
      globalBackdrop,
      hasCrossTierMatch: lead.tier !== (corroborating[0]?.tier || lead.tier),
    });
  }

  return clusters.sort((a, b) => {
    const scoreA = a.corroborating.length * 2 + (a.hasCrossTierMatch ? 5 : 0);
    const scoreB = b.corroborating.length * 2 + (b.hasCrossTierMatch ? 5 : 0);
    return scoreB - scoreA;
  });
}

async function fetchFullArticleAndImage(item) {
  try {
    const res = await fetch(item.link, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; TheSilkRoadWire/1.0)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { text: item.snippet, verifiedPrPhoto: null };
    const html = await res.text();
    const verifiedPrPhoto = extractVerifiedPressPhoto(html, res.url || item.link);
    const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => stripHtml(m[1]))
      .filter((t) => t.length > 50);
    const joined = paragraphs.join("\n\n").slice(0, 4500);
    return {
      text: joined.length > item.snippet.length ? joined : item.snippet,
      verifiedPrPhoto,
    };
  } catch {
    return { text: item.snippet, verifiedPrPhoto: null };
  }
}

async function callLlmJson(messages, tier = "writer", temperature = 0.35) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY in .env.local");

  const modelMap = {
    fast: "gpt-6-luna",
    writer: "gpt-6.1-terra",
    editor: "gpt-6.1-terra",
  };
  const model = modelMap[tier] || "gpt-6.1-terra";

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      response_format: { type: "json_object" },
      messages,
    }),
  });

  if (!res.ok) throw new Error(`OpenAI API error (${model}): ${await res.text()}`);
  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}

async function synthesizeOrReviseArticle(clusterOrExisting, editInstruction = null) {
  const wireSystemPrompt = `You are a Senior Wire Desk Editor trained under The Bloomberg Way and Reuters Handbook of Journalism standards. You write crisp, dry, institutional dispatches for The Silk Road Wire (silkroadwire.com).

HARD JOURNALISM RULES:
1. STRICT FACTUAL BODY (ZERO META-COMMENTARY): Body paragraphs must contain ONLY who, what, when, where, commercial/legal mechanics, and direct attributed quotes. NEVER write paragraphs inside the body discussing what "global markets focus on" or what "local outlets report"—that analysis belongs exclusively in the globalSignal field.
2. CITE ONCE RULE: Attribute the primary news outlet once in Paragraph 1 or 2 (e.g., "the Astana Times reported"). Do NOT repeat the outlet's name in later paragraphs—let subsequent facts and official statements stand cleanly on their own.
3. CONCRETE STAKES IN SIGNAL & OUTLOOK BOXES: Never use hedging words ("may," "could," "potentially," "might") or vague filler ("Global markets focus on..."). Name specific counterparties, executives, precedents, venues, or dollar/tonnage metrics.
4. INVERTED PYRAMID & WIRE PACING: Keep paragraphs tight (1 to 3 sentences, 35–60 words max). Mix short 8-to-12 word declarative sentences with data-heavy sentences.
5. ZERO ADJECTIVE BLOAT: Cut "significant," "crucial," "ambitious," "strategic," "comprehensive," "robust," "key," "landmark," and "poised to."
6. BANNED AI PHRASES: Never use "delve," "tapestry," "testament," "landscape," "in contrast," "moreover," "furthermore," "additionally," "it is worth noting," "against this backdrop," or "in conclusion."

FEW-SHOT BENCHMARK:
[BAD AI DRAFT]:
"Global sports markets focus on major UFC events in North America and Europe, while the Astana Times reports Kazakhstan is poised to significantly boost tourism. This may enhance Almaty's international profile, potentially increasing foreign visitors."

[GOOD WIRE DISPATCH]:
"ASTANA — TKO Group Holdings will stage a UFC card and Zuffa Boxing event in Almaty under a new agreement signed with Kazakh state sports authorities, the Astana Times reported.\n\nThe contract brings the promotion to Central Asia for the first time, pairing an octagon fight night with a boxing showcase at Almaty Arena.\n\nKazakhstan's Ministry of Tourism and Sports expects the doubleheader to draw regional spectators and international broadcast coverage across Eurasia."
[GOOD GLOBAL SIGNAL]: "International MMA media are centering coverage on undefeated Kazakh welterweight contender Shavkat Rakhmonov headlining on home soil, while Astana outlets emphasize state sports-tourism revenue and the Zuffa Boxing co-promotion."
[GOOD REGIONAL OUTLOOK]: "Almaty becomes the first Central Asian city to host a UFC card, expanding TKO Group's Eurasian footprint following Baku, Azerbaijan's debut event in 2025."`;

  if (editInstruction) {
    const revised = await callLlmJson(
      [
        { role: "system", content: wireSystemPrompt },
        {
          role: "user",
          content: `Revise this existing NewsArticle JSON per the editor's instruction while obeying all Hard Journalism Rules:
INSTRUCTION: "${editInstruction}"
EXISTING JSON:
${JSON.stringify(clusterOrExisting, null, 2)}
Return the full updated JSON with the exact same keys.`,
        },
      ],
      "writer",
      0.3
    );
    return { ...clusterOrExisting, ...revised };
  }

  const { lead, corroborating, globalBackdrop } = clusterOrExisting;
  const leadData = await fetchFullArticleAndImage(lead);
  const extraSourcesData = await Promise.all(
    corroborating.map(async (c, i) => {
      const fetched = await fetchFullArticleAndImage(c);
      return {
        ...c,
        verifiedPrPhoto: fetched.verifiedPrPhoto,
        promptBlock: `CORROBORATING SOURCE ${i + 1} [${c.outlet} | ${c.bias}]:\nHEADLINE: ${c.title}\nURL: ${c.link}\nTEXT: ${fetched.text.slice(0, 2000)}`,
      };
    })
  );

  clusterOrExisting._extractedImages = [
    { outlet: lead.outlet, tier: lead.tier, verifiedPrPhoto: leadData.verifiedPrPhoto },
    ...extraSourcesData.map((s) => ({
      outlet: s.outlet,
      tier: s.tier,
      verifiedPrPhoto: s.verifiedPrPhoto,
    })),
  ].sort((a, b) => Number(a.tier === "local") - Number(b.tier === "local"));

  // PASS 1: Pure Fact Extraction via gpt-6-luna
  const rawBundle = `PRIMARY [${lead.outlet}]: ${lead.title}\n${leadData.text}\n\n${extraSourcesData.map((s) => s.promptBlock).join("\n\n")}`;
  const factSheet = await callLlmJson(
    [
      {
        role: "system",
        content:
          "You are a wire desk research clerk. Extract ONLY hard, verifiable facts, dates, locations, dollar/tonnage numbers, company/ministry names, and verbatim quotes. Reject routine sports match results, celebrity gossip, arts/theater, lifestyle, or non-Eurasian local crime/weather (accept sports ONLY when tied to major sovereign infrastructure, state tourism investment, or multinational venue contracts).",
      },
      {
        role: "user",
        content: `Extract a clean fact sheet from these sources (or return {"skip": true, "reason": "..."} if off-beat):
${rawBundle}

Return JSON:
{
  "skip": false,
  "actors": ["Exact names, titles, ministries, companies"],
  "numbers": ["Exact dollar amounts, percentages, tonnages, dates"],
  "verifiedFacts": ["Atomic fact 1 with attribution", "Atomic fact 2 with attribution"],
  "quotes": ["Direct attributed quote if present"],
  "nextMilestone": "Concrete upcoming date, tender, or operational step"
}`,
      },
    ],
    "fast",
    0.0
  );

  if (factSheet.skip) return { skip: true, reason: factSheet.reason };

  // PASS 2: Inverted-Pyramid Wire Drafting via gpt-6.1-terra
  const draftJson = await callLlmJson(
    [
      { role: "system", content: wireSystemPrompt },
      {
        role: "user",
        content: `Write a publication-ready wire dispatch using ONLY the verified Fact Sheet below. Do NOT invent facts or claim global outlets covered this unless listed in VERIFIED SOURCES.

VERIFIED SOURCES: ${[lead.outlet, ...corroborating.map((c) => c.outlet)].join(", ")}
DATELINE DATE: ${lead.pubDate}
VERIFIED FACT SHEET:
${JSON.stringify(factSheet, null, 2)}

GLOBAL MARKET CONTEXT (for background awareness only—do not fabricate links):
${globalBackdrop.join("\n")}

Return strictly valid JSON:
{
  "slug": "url-safe-kebab-case-slug",
  "headline": "Active-verb wire headline, max 12 words, no colons or clickbait",
  "subheadline": "1-sentence factual deck with key figure or actor, max 20 words",
  "dateline": "PRIMARY CITY / SECONDARY CITY IN CAPS",
  "regionSlug": "one of: kazakhstan | uzbekistan | kyrgyzstan | tajikistan | turkmenistan | eurasia-wide",
  "regionLabel": "Human readable region name",
  "topicSlug": "one of: middle-corridor | global-signal | energy-minerals | diplomacy-security",
  "topicLabel": "Human readable topic label",
  "readTime": "3 MIN READ",
  "leaderQueries": ["Exact full first-and-last names of named presidents/leaders in headline, or []"],
  "imageQueries": ["2-3 word concrete Unsplash query for city or physical infrastructure, or []"],
  "eventCaption": "1-sentence factual caption describing the news photo.",
  "archivalCaption": "City, Country — File photo.",
  "keyFacts": ["Fact 1 with exact figure", "Fact 2 with exact figure", "Fact 3 with exact figure"],
  "globalSignal": "1-2 concrete sentences comparing specific international coverage angles, named principals, or capital markets against domestic reporting—zero generic 'Global markets focus on' filler.",
  "regionalImpact": "1-2 declarative sentences stating one concrete precedent, venue/corridor milestone, or economic metric—zero 'may,' 'could,' or 'potentially.'",
  "body": [
    "Paragraph 1 (40-60 words): Hard wire lead—Who, What, Where, When, exact figures, and single primary outlet attribution.",
    "Paragraph 2 (40-65 words): Operational/commercial mechanics—contract terms, capacity, routes, or financial structure (do NOT repeat the outlet name).",
    "Paragraph 3 (40-60 words): Direct attributed quote or official position from a named ministry, executive, or principal.",
    "Paragraph 4 (35-55 words): Concrete next operational milestone—construction start, tender date, ratification vote, or event schedule (NO meta-commentary on media framing)."
  ]
}`,
      },
    ],
    "writer",
    0.35
  );

  // PASS 3: Copy-Desk De-AI Linter via gpt-6.1-terra
  const fullTextBlob = [draftJson.headline, draftJson.subheadline, draftJson.globalSignal, draftJson.regionalImpact, ...(draftJson.body || [])].join(" ");
  const triggeredPatterns = BANNED_AI_PATTERNS.filter((rx) => rx.test(fullTextBlob)).map((rx) => rx.source);

  let finalJson = draftJson;
  if (triggeredPatterns.length > 0) {
    const cleaned = await callLlmJson(
      [
        { role: "system", content: wireSystemPrompt },
        {
          role: "user",
          content: `COPY-DESK LINT FAILURE: Your draft triggered these banned AI patterns: ${triggeredPatterns.join(", ")}.
Rewrite the affected sentences in "headline", "subheadline", "globalSignal", "regionalImpact", and "body" so they read like dry Reuters/Bloomberg wire copy. Keep all numbers and facts identical. Return the full corrected JSON:
${JSON.stringify(draftJson, null, 2)}`,
        },
      ],
      "editor",
      0.15
    );
    finalJson = { ...draftJson, ...cleaned };
  }

  const photo = await fetchDynamicPhoto({
    sourceCandidates: clusterOrExisting._extractedImages || [],
    leaderQueries: finalJson.leaderQueries || [],
    imageQueries: [...(finalJson.imageQueries || []), finalJson.regionLabel],
  });

  const allSources = [lead, ...corroborating].map((s) => ({
    outlet: s.outlet,
    title: s.title,
    url: s.link,
    regionBias: s.bias,
  }));

  return {
    id: `wire-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    slug: finalJson.slug,
    headline: finalJson.headline,
    subheadline: finalJson.subheadline,
    dateline: finalJson.dateline,
    regionSlug: finalJson.regionSlug,
    regionLabel: finalJson.regionLabel,
    topicSlug: finalJson.topicSlug,
    topicLabel: finalJson.topicLabel,
    publishedAt: formatEstTimestamp(lead.pubDate),
    readTime: finalJson.readTime || "3 MIN READ",
    ...(photo.imageUrl
      ? {
          imageUrl: photo.imageUrl,
          imageCaption: photo.isRealEventPhoto
            ? finalJson.eventCaption || `${finalJson.headline} — The Silk Road Wire.`
            : finalJson.archivalCaption || `${finalJson.dateline} — File photo.`,
          imageCredit: photo.imageCredit,
        }
      : {}),
    isBreaking: true,
    isLeadHero: true,
    keyFacts: finalJson.keyFacts || [],
    globalSignal: finalJson.globalSignal || "",
    regionalImpact: finalJson.regionalImpact || "",
    body: finalJson.body || [],
    sources: allSources,
  };
}

async function sendDraftForApproval(article) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const factsText = article.keyFacts.map((f) => `• ${f}`).join("\n");
  const sourcesList = (article.sources || [])
    .map((s) => `• ${s.outlet} (${s.regionBias}): ${s.url}`)
    .join("\n");
  const bodyPreview = article.body.join("\n\n");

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
    `📄 FULL DISPATCH (${article.body.length} paragraphs):`,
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

  console.log("Listening for Telegram button taps, photo uploads & edit replies... (Press Ctrl+C to stop)");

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
              text: `✏️ Reply with edit instructions, send a photo directly, or type "no photo" / "photo: https://..." for "${entry.article.headline}":`,
            });
          } else if (action === "reject") {
            delete drafts[draftId];
            writeJson(DRAFTS_FILE, drafts);
            await tgApi("sendMessage", { chat_id: chatId, text: "🗑️ Draft rejected and discarded." });
          }
        }

        // Handle direct photo uploads in Telegram while editing a draft
        if (u.message?.photo && String(u.message.chat.id) === chatId) {
          const drafts = readJson(DRAFTS_FILE, {});
          const editingId = Object.keys(drafts).find((id) => drafts[id].awaitingEdit);
          if (editingId) {
            const entry = drafts[editingId];
            await tgApi("sendMessage", { chat_id: chatId, text: "⏳ Uploading photo to Sanity CDN..." });
            const largestPhoto = u.message.photo[u.message.photo.length - 1];
            const hostedUrl = await downloadTelegramPhotoToSanity(largestPhoto.file_id);
            const caption = u.message.caption?.trim();
            const revised = {
              ...entry.article,
              ...(hostedUrl ? { imageUrl: hostedUrl, imageCredit: "Official Press Service" } : {}),
              ...(caption ? { imageCaption: caption } : {}),
            };
            delete drafts[editingId];
            writeJson(DRAFTS_FILE, drafts);
            await sendDraftForApproval(revised);
            continue;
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
              const rawPayload = txt.replace(/^photo:\s*/i, "").trim();
              const [customUrl, customCredit] = rawPayload.split("|").map((s) => s.trim());
              const hostedUrl = await mirrorToSanityCdn(customUrl);
              revised = {
                ...entry.article,
                imageUrl: hostedUrl || customUrl,
                imageCredit: customCredit || "Photo: Official Press Service",
              };
            };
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
