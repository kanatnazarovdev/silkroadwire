import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createClient } from "next-sanity";
import CountryFlag from "@/components/layout/CountryFlag";
import JsonLd from "@/components/seo/JsonLd";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Central Asia Journal, Field Stories & Regional Updates",
  description:
    "Editorial stories, expedition guides, archaeological discoveries, rail updates, and cultural reporting from Kazakhstan, Kyrgyzstan, Uzbekistan, Tajikistan, and Turkmenistan.",
  alternates: {
    canonical: "https://mycentralasia.com/news",
  },
  openGraph: {
    title: "Central Asia Journal & Updates | My Central Asia",
    description:
      "Regional stories, travel guides, and cultural reporting from Bishkek, Samarkand, Almaty, Dushanbe, and Ashgabat.",
    url: "https://mycentralasia.com/news",
    type: "website",
  },
};

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "rgsy2l30",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-03-24",
  useCdn: false,
  perspective: "published",
});

type PillarKey =
  | "all"
  | "history"
  | "culture"
  | "islamic-heritage"
  | "food"
  | "tour-guides";
type SortKey = "newest" | "oldest" | "pillar" | "title";

interface SanityPost {
  _id: string;
  title: string;
  slug: string;
  pillar?: Exclude<PillarKey, "all">;
  category?: string;
  countryCode?: "KG" | "UZ" | "KZ" | "TJ" | "TM";
  publishedAt?: string;
  readTime?: string;
  excerpt?: string;
  historicalEra?: string;
  dishOrigin?: string;
  guideHighlights?: string;
  coverImageUrl?: string;
  coverImageAlt?: string;
}

const GROQ_QUERY = `
  *[_type in ["editorialPost", "post", "article", "journal"] && defined(slug.current)]
  | order(coalesce(publishedAt, _createdAt) desc) {
    _id,
    title,
    "slug": slug.current,
    pillar,
    "category": coalesce(categoryLabel, category, categories[0]->title, "CENTRAL ASIA • JOURNAL"),
    countryCode,
    "publishedAt": coalesce(publishedAt, _createdAt),
    readTime,
    "excerpt": coalesce(excerpt, description, subtitle, pt::text(body)[0..220]),
    historicalEra,
    dishOrigin,
    guideHighlights,
    "coverImageUrl": coalesce(coverImage.asset->url, mainImage.asset->url, image.asset->url),
    "coverImageAlt": coalesce(coverImage.alt, mainImage.alt, title)
  }
`;

const PILLARS: { key: PillarKey; label: string; badge: string }[] = [
  { key: "all", label: "All Dispatches", badge: "ALL" },
  { key: "history", label: "History", badge: "HISTORY" },
  { key: "culture", label: "Culture", badge: "CULTURE" },
  { key: "islamic-heritage", label: "Islamic Heritage", badge: "ISLAMIC HERITAGE" },
  { key: "food", label: "Food & Cuisine", badge: "FOOD" },
  { key: "tour-guides", label: "Tour Guides", badge: "TOUR GUIDES" },
];

const PILLAR_SORT_ORDER: Record<Exclude<PillarKey, "all">, number> = {
  history: 1,
  culture: 2,
  "islamic-heritage": 3,
  food: 4,
  "tour-guides": 5,
};

function resolvePillar(post: SanityPost): Exclude<PillarKey, "all"> {
  if (post.pillar) return post.pillar;
  const text = `${post.category || ""} ${post.title || ""}`.toUpperCase();
  if (
    text.includes("TOUR GUIDE") ||
    text.includes("ITINERARY") ||
    text.includes("TRAVEL GUIDE") ||
    text.includes("EXPEDITION LOGISTICS")
  ) {
    return "tour-guides";
  }
  if (
    text.includes("ISLAMIC") ||
    text.includes("MAWARANNAHR") ||
    text.includes("BUKHARI") ||
    text.includes("QURAN")
  ) {
    return "islamic-heritage";
  }
  if (
    text.includes("FOOD") ||
    text.includes("CUISINE") ||
    text.includes("PLOV") ||
    text.includes("LAGMAN") ||
    text.includes("DUNGAN")
  ) {
    return "food";
  }
  if (
    text.includes("HISTORY") ||
    text.includes("SILK ROAD") ||
    text.includes("ARCHAEOLOGY") ||
    text.includes("TIMUR")
  ) {
    return "history";
  }
  return "culture";
}

function inferCountryCode(category?: string): "KG" | "UZ" | "KZ" | "TJ" | "TM" {
  const upper = (category || "").toUpperCase();
  if (upper.includes("UZBEK")) return "UZ";
  if (upper.includes("KAZAKH")) return "KZ";
  if (upper.includes("TAJIK")) return "TJ";
  if (upper.includes("TURKMEN")) return "TM";
  return "KG";
}

function formatEditorialDate(isoDate?: string) {
  if (!isoDate) return "RECENT DISPATCH";
  return new Date(isoDate)
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    .toUpperCase();
}

function buildHref(pillar: PillarKey, sort: SortKey) {
  const params = new URLSearchParams();
  if (pillar !== "all") params.set("pillar", pillar);
  if (sort !== "newest") params.set("sort", sort);
  const query = params.toString();
  return query ? `/news?${query}` : "/news";
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ pillar?: string; sort?: string }>;
}) {
  const resolvedParams = (await searchParams) || {};
  const activePillar: PillarKey = PILLARS.some((p) => p.key === resolvedParams.pillar)
    ? (resolvedParams.pillar as PillarKey)
    : "all";
  const activeSort: SortKey = ["newest", "oldest", "pillar", "title"].includes(
    String(resolvedParams.sort)
  )
    ? (resolvedParams.sort as SortKey)
    : "newest";

  const rawPosts = await sanityClient.fetch<SanityPost[]>(GROQ_QUERY);

  const enriched = rawPosts.map((post) => ({
    ...post,
    resolvedPillar: resolvePillar(post),
  }));

  const filtered =
    activePillar === "all"
      ? enriched
      : enriched.filter((post) => post.resolvedPillar === activePillar);

  const posts = [...filtered].sort((a, b) => {
    if (activeSort === "oldest") {
      return new Date(a.publishedAt || 0).getTime() - new Date(b.publishedAt || 0).getTime();
    }
    if (activeSort === "pillar") {
      const rankDiff =
        PILLAR_SORT_ORDER[a.resolvedPillar] - PILLAR_SORT_ORDER[b.resolvedPillar];
      if (rankDiff !== 0) return rankDiff;
      return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
    }
    if (activeSort === "title") {
      return a.title.localeCompare(b.title);
    }
    return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
  });

  const leadPost = posts[0];
  const secondaryPosts = posts.slice(1, 3);
  const remainingPosts = posts.slice(3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: "https://mycentralasia.com/news",
        name: "Central Asia Journal & Updates",
        description:
          "Journal essays, archaeological updates, conservation stories, culinary dispatches, tour guides, and travel information across Central Asia.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://mycentralasia.com" },
          { "@type": "ListItem", position: 2, name: "Journal & Updates", item: "https://mycentralasia.com/news" },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#F5F1E8] text-[#101D2E]">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 pt-14 pb-20">
        {/* Editorial Masthead & Controls */}
        <div className="border-b border-[#101D2E]/20 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.24em] text-[#B84A27] uppercase">
            <span>FIELD JOURNAL &amp; REGIONAL UPDATES</span>
            <span className="text-[#101D2E]/60">
              BISHKEK • SAMARKAND • ALMATY • DUSHANBE • ASHGABAT
            </span>
          </div>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-normal text-[#101D2E]">
            Journal &amp; Updates
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#101D2E]/80 font-light leading-relaxed">
            In-depth field guides, tour routes, Silk Road archaeology, Islamic
            heritage, nomadic and Dungan cuisine, and overland reporting across
            Central Asia.
          </p>

          {/* Pillar Filter & Sort Controls */}
          <div className="mt-8 flex flex-col gap-4 pt-6 border-t border-[#101D2E]/10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {PILLARS.map((pillar) => {
                const isSelected = activePillar === pillar.key;
                const count =
                  pillar.key === "all"
                    ? enriched.length
                    : enriched.filter((p) => p.resolvedPillar === pillar.key).length;
                return (
                  <Link
                    key={pillar.key}
                    href={buildHref(pillar.key, activeSort)}
                    className={`border px-3.5 py-2 font-mono text-[10.5px] tracking-[0.16em] uppercase transition-colors ${
                      isSelected
                        ? "border-[#101D2E] bg-[#101D2E] text-[#F5F1E8]"
                        : "border-[#101D2E]/20 bg-[#EBE4D5]/40 text-[#101D2E]/80 hover:border-[#101D2E]"
                    }`}
                  >
                    {pillar.label} ({count})
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#101D2E]/70">
              <span>SORT:</span>
              {(
                [
                  { key: "newest", label: "Newest" },
                  { key: "pillar", label: "By Pillar" },
                  { key: "title", label: "A–Z" },
                  { key: "oldest", label: "Oldest" },
                ] as { key: SortKey; label: string }[]
              ).map((option) => {
                const isCurrentSort = activeSort === option.key;
                return (
                  <Link
                    key={option.key}
                    href={buildHref(activePillar, option.key)}
                    className={`border px-2.5 py-1.5 transition-colors ${
                      isCurrentSort
                        ? "border-[#B84A27] text-[#B84A27] font-semibold"
                        : "border-[#101D2E]/15 text-[#101D2E]/65 hover:border-[#101D2E]/40"
                    }`}
                  >
                    {option.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Magazine Grid */}
        {posts.length === 0 ? (
          <div className="mt-12 border border-[#101D2E]/15 bg-[#EBE4D5]/50 p-10 text-center">
            <div className="font-mono text-[11px] tracking-[0.22em] text-[#B84A27] uppercase">
              ARCHIVE INITIALIZING
            </div>
            <p className="mt-2 font-serif text-2xl text-[#101D2E]">
              No published dispatches match this filter yet.
            </p>
            <p className="mt-2 text-sm text-[#101D2E]/70">
              Publish a <code className="font-mono text-xs">journal</code> entry in{" "}
              <Link href="/studio" className="underline text-[#0F4C81]">
                Sanity Studio
              </Link>{" "}
              or switch back to{" "}
              <Link href="/news" className="underline text-[#0F4C81]">
                All Dispatches
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {/* Lead Feature Dispatch (Bloomberg / NYT Cover Layout) */}
            {leadPost && (
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#101D2E]/20 pb-12 items-center">
                <div className="lg:col-span-7">
                  <Link
                    href={`/news/${leadPost.slug}`}
                    className="group block overflow-hidden border border-[#101D2E]/15 bg-[#EBE4D5]"
                  >
                    {leadPost.coverImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={leadPost.coverImageUrl}
                        alt={leadPost.coverImageAlt || leadPost.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="aspect-[16/10] w-full bg-[#EBE4D5] flex items-center justify-center font-mono text-xs tracking-[0.2em] text-[#101D2E]/45 uppercase">
                        MY CENTRAL ASIA ARCHIVE
                      </div>
                    )}
                  </Link>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-[#0F4C81] uppercase">
                      <CountryFlag
                        code={leadPost.countryCode || inferCountryCode(leadPost.category)}
                      />
                      <span className="text-[#B84A27] font-semibold">
                        LEAD DISPATCH •{" "}
                        {PILLARS.find((p) => p.key === leadPost.resolvedPillar)?.badge ||
                          "JOURNAL"}
                      </span>
                      <span className="text-[#101D2E]/30">•</span>
                      <span className="text-[#101D2E]/60">
                        {formatEditorialDate(leadPost.publishedAt)}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif italic font-bold text-3xl sm:text-4xl leading-[1.15] text-[#101D2E]">
                      <Link
                        href={`/news/${leadPost.slug}`}
                        className="hover:text-[#B84A27] transition-colors"
                      >
                        {leadPost.title}
                      </Link>
                    </h2>

                    {(leadPost.historicalEra ||
                      leadPost.dishOrigin ||
                      leadPost.guideHighlights) && (
                      <div className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#101D2E]/65">
                        {leadPost.historicalEra && <span>Era: {leadPost.historicalEra}</span>}
                        {leadPost.dishOrigin && (
                          <span>Tradition: {leadPost.dishOrigin}</span>
                        )}
                        {leadPost.guideHighlights && (
                          <span>Route: {leadPost.guideHighlights}</span>
                        )}
                      </div>
                    )}

                    {leadPost.excerpt && (
                      <p className="mt-4 text-base text-[#101D2E]/80 leading-relaxed font-light">
                        {leadPost.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#101D2E]/10">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#101D2E]/60">
                      {leadPost.readTime || "9 MIN READ"}
                    </span>
                    <Link
                      href={`/news/${leadPost.slug}`}
                      className="inline-flex items-center gap-1.5 bg-[#101D2E] text-[#F5F1E8] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] uppercase hover:bg-[#B84A27] transition-colors"
                    >
                      <span>READ DISPATCH</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Two-Column Featured Pair */}
            {secondaryPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#101D2E]/15 pb-12">
                {secondaryPosts.map((post) => {
                  const flagCode = post.countryCode || inferCountryCode(post.category);
                  const pillarInfo = PILLARS.find((p) => p.key === post.resolvedPillar);
                  return (
                    <article key={post._id} className="group flex flex-col">
                      <Link
                        href={`/news/${post.slug}`}
                        className="block overflow-hidden border border-[#101D2E]/15 bg-[#EBE4D5]"
                      >
                        {post.coverImageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={post.coverImageUrl}
                            alt={post.coverImageAlt || post.title}
                            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="aspect-[16/10] w-full bg-[#EBE4D5] flex items-center justify-center font-mono text-[10px] tracking-[0.2em] text-[#101D2E]/40 uppercase">
                            FIELD ARCHIVE
                          </div>
                        )}
                      </Link>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-[#0F4C81] uppercase">
                        <CountryFlag code={flagCode} />
                        <span className="text-[#B84A27] font-semibold">
                          {pillarInfo?.badge || "JOURNAL"}
                        </span>
                        <span className="text-[#101D2E]/30">•</span>
                        <span className="text-[#101D2E]/60">
                          {formatEditorialDate(post.publishedAt)}
                        </span>
                        {post.readTime && (
                          <>
                            <span className="text-[#101D2E]/30">•</span>
                            <span className="text-[#101D2E]/60">{post.readTime}</span>
                          </>
                        )}
                      </div>

                      <h2 className="mt-2 font-serif font-bold text-2xl sm:text-[28px] leading-[1.2] text-[#101D2E]">
                        <Link
                          href={`/news/${post.slug}`}
                          className="hover:text-[#B84A27] transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      {post.excerpt && (
                        <p className="mt-2.5 text-sm sm:text-base text-[#101D2E]/78 leading-relaxed font-light line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {/* Three-Column Editorial Grid for Remaining Dispatches */}
            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {remainingPosts.map((post) => {
                  const flagCode = post.countryCode || inferCountryCode(post.category);
                  const pillarInfo = PILLARS.find((p) => p.key === post.resolvedPillar);
                  return (
                    <article
                      key={post._id}
                      className="group flex flex-col justify-between border-t border-[#101D2E]/15 pt-5"
                    >
                      <div>
                        <Link
                          href={`/news/${post.slug}`}
                          className="mb-4 block overflow-hidden border border-[#101D2E]/15 bg-[#EBE4D5]"
                        >
                          {post.coverImageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={post.coverImageUrl}
                              alt={post.coverImageAlt || post.title}
                              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="aspect-[16/10] w-full bg-[#EBE4D5] flex items-center justify-center font-mono text-[10px] tracking-[0.2em] text-[#101D2E]/40 uppercase">
                              DISPATCH
                            </div>
                          )}
                        </Link>

                        <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] tracking-[0.18em] text-[#0F4C81] uppercase">
                          <CountryFlag code={flagCode} />
                          <span className="text-[#B84A27] font-semibold">
                            {pillarInfo?.badge || "JOURNAL"}
                          </span>
                          <span className="text-[#101D2E]/30">•</span>
                          <span className="text-[#101D2E]/60">
                            {formatEditorialDate(post.publishedAt)}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl sm:text-2xl leading-[1.25] text-[#101D2E]">
                          <Link
                            href={`/news/${post.slug}`}
                            className="hover:text-[#B84A27] transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        {post.excerpt && (
                          <p className="mt-2.5 text-sm text-[#101D2E]/78 leading-relaxed font-light line-clamp-3">
                            {post.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-[#101D2E]/65">
                        <span>{post.readTime || "6 MIN READ"}</span>
                        <Link
                          href={`/news/${post.slug}`}
                          className="inline-flex items-center gap-1 text-[#101D2E] hover:text-[#B84A27] font-semibold transition-colors"
                        >
                          <span>READ</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}