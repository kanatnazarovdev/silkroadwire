import Parser from "rss-parser";

function extractOgImage(html: string, baseUrl: string): string | null {
  const m1 = html.match(/<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["']/i)?.[1];
  const m2 = html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|twitter:image)["']/i)?.[1];
  const raw = (m1 || m2 || "").trim();
  if (!raw || /getty|reuters|afp|shutterstock|alamy|apimages/i.test(raw)) return null;
  try {
    return new URL(raw, baseUrl).href;
  } catch {
    return null;
  }
}

const parser = new Parser({
  timeout: 12000,
  customFields: {
    item: [
      ["media:content", "mediaContent", { keepArray: true }],
      ["media:thumbnail", "mediaThumbnail"],
      ["content:encoded", "contentEncoded"],
    ],
  },
  headers: {
    "User-Agent": "TheSilkRoadWire-EditorialBot/1.0 (https://silkroadwire.com; editorial@silkroadwire.com)",
  },
});

const RSS_FEEDS = [
  { outlet: "Gazeta.uz (English)", url: "https://www.gazeta.uz/en/rss/", bias: "Local Domestic (Uzbekistan)", tier: "local" },
  { outlet: "Astana Times", url: "https://astanatimes.com/feed/", bias: "Local Domestic (Kazakhstan)", tier: "local" },
  { outlet: "24.kg (English)", url: "https://24.kg/english/rss/", bias: "Local Domestic (Kyrgyzstan)", tier: "local" },
  { outlet: "The Times of Central Asia", url: "https://timesca.com/feed/", bias: "Regional Wire", tier: "local" },
  { outlet: "Eurasianet", url: "https://eurasianet.org/rss.xml", bias: "Regional Specialist", tier: "local" },
  { outlet: "The Diplomat (Central Asia)", url: "https://thediplomat.com/regions/central-asia/feed/", bias: "Regional Policy", tier: "local" },
  { outlet: "RFE/RL Central Asia", url: "https://www.rferl.org/api/z-pqpiev-qpp", bias: "International Regional", tier: "local" },
  { outlet: "The Guardian (Central & South Asia)", url: "https://www.theguardian.com/world/south-and-central-asia/rss", bias: "Global Editorial (UK)", tier: "global" },
  { outlet: "The Guardian (World)", url: "https://www.theguardian.com/world/rss", bias: "Global Macro (UK)", tier: "global" },
  { outlet: "Bloomberg (Central Asia Wire)", url: "https://news.google.com/rss/search?q=site:bloomberg.com+(%22Central+Asia%22+OR+Kazakhstan+OR+Uzbekistan+OR+%22Middle+Corridor%22)&hl=en-US&gl=US&ceid=US:en", bias: "Global Markets (US)", tier: "global" },
  { outlet: "Reuters (Central Asia Wire)", url: "https://news.google.com/rss/search?q=site:reuters.com+(%22Central+Asia%22+OR+Kazakhstan+OR+Uzbekistan+OR+Kyrgyzstan)&hl=en-US&gl=US&ceid=US:en", bias: "Global Institutional Wire", tier: "global" },
];

const BANNED_AI_PATTERNS = [
  /\bunderscores?\b/i, /\bhighlights?\b/i, /\bpoised to\b/i, /\bpivotal\b/i,
  /\btapestry\b/i, /\bdelve\b/i, /\blandscape\b/i, /\btestament to\b/i,
  /\bkey takeaway\b/i, /\bpolicymakers should\b/i, /\bmoreover,\b/i,
  /\bfurthermore,\b/i, /\badditionally,\b/i, /\bin contrast,\b/i,
  /\bagainst this backdrop\b/i, /\bmarks a significant\b/i, /\bpotentially\b/i,
  /\bmay\s+(?:enhance|boost|increase|strengthen|attract)\b/i,
  /\bcould\s+(?:enhance|boost|increase|strengthen|attract|significantly)\b/i,
];

const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const SANITY_API_VER = "v2026-03-24";

const BROWSER_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

function stripHtml(str = "") {
  return str.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function formatEstTimestamp(dateInput?: string) {
  const d = dateInput ? new Date(dateInput) : new Date();
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const est = new Date(d.toLocaleString("en-US", { timeZone: "America/New_York" }));
  return `${months[est.getMonth()]} ${String(est.getDate()).padStart(2, "0")}, ${est.getFullYear()} • ${String(est.getHours()).padStart(2, "0")}:${String(est.getMinutes()).padStart(2, "0")} EST`;
}

function normalizeDateline(rawDateline: unknown, regionLabel: unknown) {
  const val = String(rawDateline || "").trim();
  const isMissing =
    !val || /not\s+(?:provided|specified|disclosed|given)|unknown|n\/a|unspecified/i.test(val);
  return (isMissing ? String(regionLabel || "CENTRAL ASIA") : val).toUpperCase();
}

export async function tgApi(method: string, payload: Record<string, unknown>) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("Missing TELEGRAM_BOT_TOKEN");
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

async function sanityQuery<T>(groq: string): Promise<T> {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/${SANITY_API_VER}/data/query/${SANITY_DATASET}?perspective=raw&query=${encodeURIComponent(groq)}`;
  const res = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
  });
  const data = await res.json();
  return data.result;
}

async function sanityMutate(mutations: unknown[]) {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN");
  const res = await fetch(
    `https://${SANITY_PROJECT_ID}.api.sanity.io/${SANITY_API_VER}/data/mutate/${SANITY_DATASET}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ mutations }),
    }
  );
  if (!res.ok) throw new Error(`Sanity mutate failed: ${await res.text()}`);
}

export async function mirrorToSanityCdn(imageUrl: string): Promise<string | null> {
  if (!imageUrl) return null;
  if (imageUrl.includes("cdn.sanity.io")) return imageUrl;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    console.log("[PHOTO] Mirror skipped: Missing SANITY_API_WRITE_TOKEN");
    return null;
  }
  try {
    const imgRes = await fetch(imageUrl, {
      headers: {
        "User-Agent": BROWSER_HEADERS["User-Agent"],
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(9000),
    });
    if (!imgRes.ok) {
      console.log("[PHOTO] Mirror download failed:", imgRes.status, imageUrl);
      return null;
    }
    let contentType = imgRes.headers.get("content-type") || "image/jpeg";
    if (contentType === "application/octet-stream" || !contentType.startsWith("image/")) {
      if (/\.(jpe?g|png|webp)(\?|$)/i.test(imageUrl) || imageUrl.includes("api.telegram.org/file/")) {
        contentType = imageUrl.toLowerCase().endsWith(".png")
          ? "image/png"
          : imageUrl.toLowerCase().endsWith(".webp")
          ? "image/webp"
          : "image/jpeg";
      } else {
        console.log("[PHOTO] Mirror invalid content-type:", contentType, imageUrl);
        return null;
      }
    }
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    if (buffer.byteLength < 12000) {
      console.log("[PHOTO] Mirror image too small:", buffer.byteLength, imageUrl);
      return null;
    }

    const upRes = await fetch(
      `https://${SANITY_PROJECT_ID}.api.sanity.io/${SANITY_API_VER}/assets/images/${SANITY_DATASET}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": contentType },
        body: buffer,
      }
    );
    if (!upRes.ok) {
      console.log("[PHOTO] Mirror Sanity upload failed:", upRes.status, await upRes.text());
      return null;
    }
    const data = await upRes.json();
    return data?.document?.url || null;
  } catch (err: any) {
    console.log("[PHOTO] Mirror error:", err?.message || err, imageUrl);
    return null;
  }
}

export async function downloadTelegramPhotoToSanity(fileId: string): Promise<string | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const fileMeta = await tgApi("getFile", { file_id: fileId });
  const filePath = fileMeta?.result?.file_path;
  if (!filePath) return null;
  return mirrorToSanityCdn(`https://api.telegram.org/file/bot${token}/${filePath}`);
}

function extractVerifiedPressPhoto(html = "", baseUrl = "", outlet = "") {
  const safePr = [/press\s*service/i, /akorda/i, /president\.uz/i, /gov\.kz/i, /ministry/i, /silkroad\s+innovation\s+hub/i, /astana\s+hub/i, /ufc|tko\s+group/i, /ebrd|asian\s+development\s+bank|world\s+bank/i];
  const blocked = [/reuters/i, /getty/i, /afp/i, /associated\s+press|\bap\b/i, /tass|ria\s+novosti|sputnik/i, /kazinform/i, /shutterstock|alamy|istock|epa/i];

  for (const fig of html.matchAll(/<figure[^>]*>([\s\S]*?)<\/figure>/gi)) {
    const imgMatch = fig[1].match(/<img[^>]+(?:src|data-src)=["']([^"']+)["']/i);
    const capMatch = fig[1].match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i);
    if (!imgMatch?.[1] || !capMatch?.[1]) continue;
    const cap = stripHtml(capMatch[1]);
    if (blocked.some((rx) => rx.test(cap)) || !safePr.some((rx) => rx.test(cap))) continue;
    try {
      const resolvedUrl = new URL(imgMatch[1].trim(), baseUrl).href;
      const creditMatch = cap.match(/(?:Photo|Image|Credit)\s*:\s*([^.|\n]+)/i);
      return { imageUrl: resolvedUrl, imageCredit: creditMatch ? `Photo: ${creditMatch[1].trim()}` : `Photo: ${cap.slice(0, 70)}` };
    } catch {}
  }
  const ogMatch =
    html.match(/<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|twitter:image)["']/i)?.[1];
  if (ogMatch && !blocked.some((rx) => rx.test(ogMatch))) {
    try {
      const resolvedUrl = new URL(ogMatch.trim(), baseUrl).href;
      return { imageUrl: resolvedUrl, imageCredit: outlet ? `Photo: ${outlet}` : "Photo: Official Press Service" };
    } catch {}
  }
  const ogFallback = extractOgImage(html, baseUrl);
  if (ogFallback) return { imageUrl: ogFallback, imageCredit: outlet ? `Photo: ${outlet}` : "Photo: Official Press Service" };
  return null;
}

async function callLlmJson(messages: { role: string; content: string }[], tier: "fast" | "writer") {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY");
  const model = tier === "fast" ? "gpt-6-luna" : "gpt-6.1-terra";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, response_format: { type: "json_object" }, messages }),
  });
  if (!res.ok) throw new Error(`OpenAI (${model}) error: ${await res.text()}`);
  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}

const WIRE_SYSTEM_PROMPT = `
EDITORIAL RULES (STRICT):
- Put the strongest concrete numbers (dollar amounts, megawatts, percentages, dates, fund sizes) directly in the main body paragraphs first—never bury them only in callout boxes.
- Include at least ONE short direct verbatim quote from a named official, minister, or spokesperson if present in the source.
- keyFacts: 3 crisp, scannable facts from the story for skimmers.
- globalSignal: explain ONLY external/macro significance (why the U.S., EU, China, Russia, or global markets care). Do NOT copy or paraphrase sentences from the main body.
- regionalImpact: explain ONLY spillover impact on neighboring Central Asian states (Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, Turkmenistan) or regional trade corridors. Do NOT copy or paraphrase sentences from the main body.

You are a Senior Wire Desk Editor trained under The Bloomberg Way and Reuters Handbook of Journalism standards. You write crisp, dry, institutional dispatches for The Silk Road Wire (silkroadwire.com).
HARD RULES:
1. STRICT FACTUAL BODY: Body paragraphs contain ONLY who, what, when, where, commercial mechanics, and attributed quotes. Never put meta-commentary on media framing inside body paragraphs.
2. CITE ONCE: Attribute the primary news outlet once in Paragraph 1 or 2. Do not repeat the outlet name in later paragraphs.
3. CONCRETE BOXES: Never use "may," "could," "potentially," or "Global markets focus on..." in globalSignal or regionalImpact. Name specific actors, venues, precedents, or figures.
4. WIRE PACING: 1 to 3 sentences per paragraph (35–60 words max). Zero adjective bloat ("significant," "pivotal," "ambitious," "poised to," "underscores," "highlights," "moreover," "in contrast").`;

export async function runCrawlAndSendDraft() {
  const existingUrls = await sanityQuery<string[]>(
    `*[_type == "dispatch" && defined(sources)].sources[].url`
  ).catch(() => []);
  const seenSet = new Set(existingUrls || []);

  const eurasiaRx = /\b(central asia|kazakh|uzbek|kyrgyz|tajik|turkmen|astana|tashkent|bishkek|dushanbe|ashgabat|caucasus|azerbaijan|baku|armenia|georgia|silk road|middle corridor|caspian|eurasia|sco)\b/i;

  const candidates: any[] = [];
  await Promise.all(
    RSS_FEEDS.map(async (feed) => {
      try {
        const parsed = await parser.parseURL(feed.url);
        for (const item of (parsed.items || []).slice(0, 8)) {
          const link = item.link?.trim();
          if (!link || seenSet.has(link)) continue;
          const title = (item.title || "").trim();
          const snippet = stripHtml(item.contentSnippet || item.content || "").slice(0, 1500);
          if (feed.tier === "global" && !eurasiaRx.test(`${title} ${snippet}`)) continue;

          const rssImage =
            (item as any).enclosure?.url ||
            (item as any).mediaThumbnail?.$?.url ||
            (item as any).mediaContent?.[0]?.$?.url ||
            item.content?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ||
            (item as any).contentEncoded?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ||
            null;

          candidates.push({
            outlet: feed.outlet,
            bias: feed.bias,
            tier: feed.tier,
            title,
            link,
            pubDate: item.pubDate || new Date().toISOString(),
            snippet,
            rssImage,
          });
        }
      } catch {}
    })
  );

  candidates.sort((a, b) => Number(b.tier === "local") - Number(a.tier === "local") || new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  for (const lead of candidates.slice(0, 4)) {
    let text = lead.snippet;
    let prPhoto: { imageUrl: string; imageCredit: string } | null = null;
    try {
      const res = await fetch(lead.link, {
        headers: BROWSER_HEADERS,
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) {
        const html = await res.text();
        prPhoto = extractVerifiedPressPhoto(html, res.url || lead.link, lead.outlet);
        const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
          .map((m) => stripHtml(m[1]))
          .filter((t) => t.length > 50);
        if (paras.join("\n\n").length > text.length) text = paras.join("\n\n").slice(0, 4000);
      } else {
        console.log("[PHOTO] Page fetch blocked:", res.status, lead.link);
      }
    } catch (err: any) {
      console.log("[PHOTO] Page fetch error:", err?.message || err, lead.link);
    }

    if (!prPhoto && lead.rssImage) {
      prPhoto = {
        imageUrl: lead.rssImage,
        imageCredit: `Photo: ${lead.outlet}`,
      };
      console.log("[PHOTO] Using RSS image fallback:", lead.rssImage);
    }

    const factSheet = await callLlmJson(
      [
        { role: "system", content: "Extract hard facts, dates, figures, actors, and quotes. Reject routine sports contracts, coaching updates, match results, celebrity gossip, lifestyle, or off-region news by returning {\"skip\": true}." },
        { role: "user", content: `SOURCE [${lead.outlet}]: ${lead.title}\n${text}\n\nReturn JSON: {"skip": false, "actors": [], "numbers": [], "verifiedFacts": [], "quotes": [], "nextMilestone": ""}` },
      ],
      "fast"
    );
    if (factSheet.skip) continue;

    let draftJson = await callLlmJson(
      [
        { role: "system", content: WIRE_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Write a wire dispatch from this Fact Sheet:\nOUTLET: ${lead.outlet}\nDATE: ${lead.pubDate}\nFACTS: ${JSON.stringify(factSheet)}\n\nReturn JSON: {"slug":"","headline":"","subheadline":"","dateline":"CITY IN CAPS","regionSlug":"kazakhstan|uzbekistan|kyrgyzstan|tajikistan|turkmenistan|eurasia-wide","regionLabel":"","topicSlug":"middle-corridor|global-signal|energy-minerals|diplomacy-security","topicLabel":"","readTime":"3 MIN READ","eventCaption":"","keyFacts":["","",""],"globalSignal":"","regionalImpact":"","body":["","","",""]}`,
        },
      ],
      "writer"
    );

    const blob = [draftJson.headline, draftJson.subheadline, draftJson.globalSignal, draftJson.regionalImpact, ...(draftJson.body || [])].join(" ");
    const bodyLen = (draftJson.body || []).join(" ").length;
    if (bodyLen < 220) {
      console.log("Skipping thin dispatch (< 220 chars):", draftJson.headline);
      continue;
    }

    const hits = BANNED_AI_PATTERNS.filter((rx) => rx.test(blob)).map((rx) => rx.source);
    if (hits.length > 0) {
      const cleaned = await callLlmJson(
        [
          { role: "system", content: WIRE_SYSTEM_PROMPT },
          { role: "user", content: `Rewrite to remove banned AI terms (${hits.join(", ")}). Return full JSON:\n${JSON.stringify(draftJson)}` },
        ],
        "writer"
      );
      draftJson = { ...draftJson, ...cleaned };
    }

    console.log("[PHOTO] Extracted:", prPhoto?.imageUrl || "NONE", "from:", lead.link);
    const hostedPhoto = prPhoto ? await mirrorToSanityCdn(prPhoto.imageUrl) : null;
    console.log("[PHOTO] Mirrored to Sanity:", hostedPhoto || "FAILED");
    const id = `wire-${Date.now()}`;

    const doc = {
      _id: `drafts.${id}`,
      _type: "dispatch",
      headline: draftJson.headline,
      slug: { _type: "slug", current: draftJson.slug },
      subheadline: draftJson.subheadline,
      dateline: normalizeDateline(draftJson.dateline, draftJson.regionLabel),
      regionSlug: draftJson.regionSlug,
      regionLabel: draftJson.regionLabel,
      region: { _type: "reference", _ref: `region-${draftJson.regionSlug}` },
      topicSlug: draftJson.topicSlug,
      topicLabel: draftJson.topicLabel,
      topic: { _type: "reference", _ref: `topic-${draftJson.topicSlug}` },
      publishedAt: formatEstTimestamp(lead.pubDate),
      readTime: draftJson.readTime || "3 MIN READ",
      ...(hostedPhoto ? { imageUrl: hostedPhoto, imageCaption: draftJson.eventCaption, imageCredit: prPhoto!.imageCredit } : {}),
      isBreaking: true,
      isLeadHero: true,
      keyFacts: draftJson.keyFacts || [],
      globalSignal: draftJson.globalSignal || "",
      regionalImpact: draftJson.regionalImpact || "",
      body: draftJson.body || [],
      sources: [{ _key: "src-0", outlet: lead.outlet, title: lead.title, url: lead.link, regionBias: lead.bias }],
    };

    await sanityMutate([{ createOrReplace: doc }]);
    await sendDraftCardToTelegram(id, doc);
    return { status: "sent", id, headline: doc.headline };
  }

  return { status: "no_new_stories" };
}

export async function sendDraftCardToTelegram(id: string, doc: any) {
  const chatId = process.env.TELEGRAM_CHAT_ID!;
  const previewText = [
    `📝 DRAFT READY`,
    `📍 ${doc.dateline} | ${doc.topicLabel}`,
    `🖼️ Photo: ${doc.imageUrl ? `${doc.imageCredit}\n${doc.imageUrl}` : "Text-only wire card"}`,
    ``,
    `📰 ${doc.headline.toUpperCase()}`,
    `${doc.subheadline}`,
    ``,
    `🔑 KEY FACTS:`,
    ...(doc.keyFacts || []).map((f: string) => `• ${f}`),
    ``,
    `🌐 GLOBAL vs. LOCAL SIGNAL:`,
    doc.globalSignal,
    ``,
    `🧭 REGIONAL OUTLOOK:`,
    doc.regionalImpact,
    ``,
    `📄 FULL DISPATCH:`,
    ...(doc.body || []),
    ``,
    `📎 SOURCE: ${doc.sources?.[0]?.url || ""}`,
  ].join("\n").slice(0, 4000);

  await tgApi("sendMessage", {
    chat_id: chatId,
    text: previewText,
    disable_web_page_preview: false,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Approve & Publish", callback_data: `approve:${id}` },
          { text: "✏️ Edit Draft", callback_data: `edit:${id}` },
          { text: "❌ Reject", callback_data: `reject:${id}` },
        ],
      ],
    },
  });
}

export async function handleTelegramWebhookUpdate(u: any) {
  const chatId = String(process.env.TELEGRAM_CHAT_ID);

  if (u.callback_query && String(u.callback_query.message?.chat?.id) === chatId) {
    const [action, draftId] = u.callback_query.data.split(":");
    const msgId = u.callback_query.message.message_id;

    await tgApi("answerCallbackQuery", {
      callback_query_id: u.callback_query.id,
      text: action === "approve" ? "Publishing..." : action === "edit" ? "Reply below" : "Deleting...",
    });

    const draft = await sanityQuery<any>(`*[_id == "${draftId}" || _id == "drafts.${draftId}"][0]`);
    if (!draft) {
      await tgApi("sendMessage", {
        chat_id: chatId,
        text: `⚠️ Draft "${draftId}" not found in Sanity (check SANITY_API_WRITE_TOKEN).`,
      });
      await tgApi("editMessageReplyMarkup", { chat_id: chatId, message_id: msgId, reply_markup: { inline_keyboard: [] } });
      return;
    }

    if (action === "approve") {
      try {
        const { awaitingEdit, _rev, _createdAt, _updatedAt, ...cleanDoc } = draft;
        cleanDoc._id = draftId;
        await sanityMutate([
          { createOrReplace: cleanDoc },
          { delete: { id: `drafts.${draftId}` } },
        ]);
        await tgApi("editMessageReplyMarkup", { chat_id: chatId, message_id: msgId, reply_markup: { inline_keyboard: [] } });
        const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.silkroadwire.com").replace(/\/$/, "");
        await fetch(`${siteUrl}/api/revalidate`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-revalidate-secret": process.env.REVALIDATE_SECRET || "" },
          body: JSON.stringify({ tag: "articles" }),
        }).catch(() => {});

        await tgApi("sendMessage", {
          chat_id: chatId,
          text: `🚀 PUBLISHED LIVE!\nhttps://www.silkroadwire.com/news/${cleanDoc.slug?.current}`,
        });
      } catch (err: any) {
        await tgApi("sendMessage", {
          chat_id: chatId,
          text: `❌ Publish failed: ${err?.message || String(err)}`,
        }).catch(() => {});
      }
    } else if (action === "edit") {
      await sanityMutate([{ patch: { id: `drafts.${draftId}`, set: { awaitingEdit: true } } }]);
      await tgApi("sendMessage", {
        chat_id: chatId,
        text: `✏️ Reply with edit instructions, send an image directly, or type "no photo" / "photo: https://... | Photo: Credit" for "${draft.headline}":`,
      });
    } else if (action === "reject") {
      await sanityMutate([{ delete: { id: draft._id } }]);
      await tgApi("deleteMessage", { chat_id: chatId, message_id: msgId });
    }
    return;
  }

  if ((u.message?.text || u.message?.photo) && String(u.message?.chat?.id) === chatId) {
    const draft = await sanityQuery<any>(`*[_type == "dispatch" && _id in path("drafts.**") && awaitingEdit == true][0]`);
    if (!draft) return;
    const id = draft._id.replace(/^drafts\./, "");

    if (u.message.photo) {
      const largest = u.message.photo[u.message.photo.length - 1];
      const hostedUrl = await downloadTelegramPhotoToSanity(largest.file_id);
      const updated = {
        ...draft,
        awaitingEdit: false,
        ...(hostedUrl ? { imageUrl: hostedUrl, imageCredit: "Photo: Official Press Service" } : {}),
        ...(u.message.caption ? { imageCaption: u.message.caption.trim() } : {}),
      };
      await sanityMutate([{ createOrReplace: updated }]);
      await sendDraftCardToTelegram(id, updated);
      return;
    }

    const txt = u.message.text.trim();
    let updated = { ...draft, awaitingEdit: false };
    if (/^no photo$/i.test(txt)) {
      delete updated.imageUrl;
      delete updated.imageCaption;
      delete updated.imageCredit;
    } else if (/^photo:\s*https?:\/\//i.test(txt)) {
      const [rawUrl, credit] = txt.replace(/^photo:\s*/i, "").split("|").map((s: string) => s.trim());
      const hostedUrl = await mirrorToSanityCdn(rawUrl);
      updated.imageUrl = hostedUrl || rawUrl;
      updated.imageCredit = credit || "Photo: Official Press Service";
    } else {
      const revised = await callLlmJson(
        [
          { role: "system", content: WIRE_SYSTEM_PROMPT },
          { role: "user", content: `Revise this JSON per instruction: "${txt}"\n${JSON.stringify(draft)}` },
        ],
        "writer"
      );
      updated = {
        ...updated,
        ...revised,
        dateline: normalizeDateline(revised.dateline, revised.regionLabel || updated.regionLabel),
      };
    }
    await sanityMutate([{ createOrReplace: updated }]);
    await sendDraftCardToTelegram(id, updated);
  }
}