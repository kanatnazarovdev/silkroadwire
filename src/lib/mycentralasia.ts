// src/lib/mycentralasia.ts
export type McaPost = {
  title: string;
  slug: string;
  category?: string;
  imageUrl?: string;
  readTime?: string;
};

const CTA_LABELS = [
  "Read the Full Dispatch",
  "Explore This Story",
  "Go Deeper",
  "From the Journal",
  "Step Beyond the Headlines",
  "Read on My Central Asia",
  "See the Cultural Context",
  "Open Field Guide",
];

function hashSlug(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function pickRandomMcaData(
  posts: McaPost[],
  seedSlug: string,
  count = 3
) {
  if (!posts.length) return { items: [] as McaPost[], ctaLabel: CTA_LABELS[0] };

  const seed = hashSlug(seedSlug);
  const shuffled = [...posts].sort((a, b) => {
    const ha = hashSlug(a.slug + seed);
    const hb = hashSlug(b.slug + seed);
    return ha - hb;
  });

  const ctaLabel = CTA_LABELS[seed % CTA_LABELS.length];
  return {
    items: shuffled.slice(0, count),
    ctaLabel,
  };
}

export async function getMcaPosts(): Promise<McaPost[]> {
  const projectId = process.env.NEXT_PUBLIC_MCA_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_MCA_SANITY_DATASET || "production";

  const groq = `*[_type == "journal" && defined(slug.current)] | order(publishedAt desc, _createdAt desc)[0...20]{
    title,
    "slug": slug.current,
    "category": coalesce(category, topic, tag),
    "imageUrl": coalesce(mainImage.asset->url, coverImage.asset->url, image.asset->url, imageUrl),
    readTime
  }`;

  const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(
    groq
  )}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      console.error("[MCA] Sanity fetch failed:", res.status, await res.text());
      return [];
    }
    const data = await res.json();
    console.log("[MCA] Fetched journal posts:", data.result?.length ?? 0);
    return data.result || [];
  } catch (err) {
    console.error("[MCA] Fetch error:", err);
    return [];
  }
}