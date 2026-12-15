import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "im5m0k26";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const apiVersion = "2026-03-24";

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

// Parse ARTICLES & REGIONAL_DESKS from src/data/articles.ts
const rawTs = fs.readFileSync(path.resolve("src/data/articles.ts"), "utf8");
const cleanedJs = rawTs
  .replace(/export interface[\s\S]*?^}\n/gm, "")
  .replace(/export const REGIONAL_DESKS\s*=/g, "const REGIONAL_DESKS =")
  .replace(/export const ARTICLES:\s*NewsArticle\[\]\s*=/g, "const ARTICLES =")
  .concat("\nmodule.exports = { ARTICLES, REGIONAL_DESKS };");

const sandbox = { module: { exports: {} } };
vm.runInNewContext(cleanedJs, sandbox);
const { ARTICLES, REGIONAL_DESKS } = sandbox.module.exports;

const TOPICS = [
  { slug: "middle-corridor", title: "Middle Corridor & Geopolitics" },
  { slug: "global-signal", title: "Global Signal" },
  { slug: "energy-minerals", title: "Energy, Water & Resources" },
  { slug: "diplomacy-security", title: "Diplomacy & Security" },
];

const mutations = [];

// 1. Seed Region documents
for (const desk of REGIONAL_DESKS) {
  mutations.push({
    createOrReplace: {
      _id: `region-${desk.slug}`,
      _type: "region",
      title: desk.name,
      slug: { _type: "slug", current: desk.slug },
      capital: desk.capital,
      focus: desk.focus,
    },
  });
}
mutations.push({
  createOrReplace: {
    _id: "region-eurasia-wide",
    _type: "region",
    title: "Eurasia & Middle Corridor",
    slug: { _type: "slug", current: "eurasia-wide" },
  },
});

// 2. Seed Topic documents
for (const topic of TOPICS) {
  mutations.push({
    createOrReplace: {
      _id: `topic-${topic.slug}`,
      _type: "topic",
      title: topic.title,
      slug: { _type: "slug", current: topic.slug },
    },
  });
}

// 3. Seed the 4 Dispatch articles
for (const art of ARTICLES) {
  mutations.push({
    createOrReplace: {
      _id: art.id,
      _type: "dispatch",
      headline: art.headline,
      slug: { _type: "slug", current: art.slug },
      subheadline: art.subheadline,
      dateline: art.dateline,
      regionSlug: art.regionSlug,
      regionLabel: art.regionLabel,
      region: { _type: "reference", _ref: `region-${art.regionSlug}` },
      topicSlug: art.topicSlug,
      topicLabel: art.topicLabel,
      topic: { _type: "reference", _ref: `topic-${art.topicSlug}` },
      publishedAt: art.publishedAt,
      readTime: art.readTime,
      imageUrl: art.imageUrl,
      imageCaption: art.imageCaption,
      imageCredit: art.imageCredit,
      isBreaking: Boolean(art.isBreaking),
      isLeadHero: Boolean(art.isLeadHero),
      keyFacts: art.keyFacts,
      globalSignal: art.globalSignal,
      regionalImpact: art.regionalImpact,
      body: art.body,
      sources: art.sources.map((s, idx) => ({
        _key: `src-${idx}`,
        outlet: s.outlet,
        title: s.title,
        url: s.url,
        regionBias: s.regionBias,
      })),
    },
  });
}

const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;
const res = await fetch(url, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ mutations }),
});

const result = await res.json();
if (!res.ok) {
  console.error("Sanity mutation failed:", JSON.stringify(result, null, 2));
  process.exit(1);
}

console.log(`Seeded ${ARTICLES.length} articles, ${REGIONAL_DESKS.length + 1} regions, and ${TOPICS.length} topics into Sanity (${projectId}/${dataset}).`);
