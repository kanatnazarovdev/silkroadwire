import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { REGIONAL_DESKS, type NewsArticle } from "@/lib/constants";
import { getAllArticles } from "@/lib/sanity";

export async function RegionView({ slug }: { slug: string }) {
  const articles: NewsArticle[] = (await getAllArticles()) || [];

  const desk =
    slug === "eurasia-wide"
      ? {
          slug: "eurasia-wide",
          name: "Eurasia & Middle Corridor",
          capital: "REGIONAL DESK",
          focus:
            "Cross-border infrastructure, C5+1 diplomacy, South Caucasus transit links, and Eurasian macro-strategy.",
        }
      : REGIONAL_DESKS.find((d) => d.slug === slug) || {
          slug,
          name: slug.charAt(0).toUpperCase() + slug.slice(1),
          capital: "BUREAU",
          focus: "Regional geopolitical and economic reporting from The Silk Road Wire.",
        };

  const matching =
    slug === "eurasia-wide"
      ? articles
      : articles.filter((a) => a.regionSlug === slug || a.regionSlug === "eurasia-wide");

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-10 sm:py-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        {/* Region Switcher Strip */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-4 mb-6 font-mono text-[11px] font-bold uppercase tracking-wider">
          <Link
            href="/region/eurasia-wide"
            className={`px-3 py-1.5 border ${
              slug === "eurasia-wide"
                ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                : "border-neutral-300 text-neutral-700 hover:border-[#0A0A0A]"
            }`}
          >
            Eurasia-Wide
          </Link>
          {REGIONAL_DESKS.map((d) => (
            <Link
              key={d.slug}
              href={`/region/${d.slug}`}
              className={`px-3 py-1.5 border ${
                slug === d.slug
                  ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                  : "border-neutral-300 text-neutral-700 hover:border-[#0A0A0A]"
              }`}
            >
              {d.name}
            </Link>
          ))}
        </div>

        <div className="border-b-2 border-[#0A0A0A] pb-5 mb-8">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-1">
            {desk.capital} DESK
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            {desk.name}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl">
            {desk.focus}
          </p>
        </div>

        {matching.length > 0 ? (
          <div className="divide-y divide-neutral-200">
            {matching.map((article) => (
              <article key={article.id} className="py-7 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6">
                {article.imageUrl && (
                  <div className="md:col-span-4">
                    <Link href={`/news/${article.slug}`}>
                      <img
                        referrerPolicy="no-referrer"
                        src={article.imageUrl}
                        alt={article.headline}
                        className="w-full h-48 object-cover border border-neutral-200"
                      />
                    </Link>
                  </div>
                )}
                <div className={article.imageUrl ? "md:col-span-8" : "md:col-span-12"}>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#DC2626] mb-1.5">
                    {article.dateline} • {article.publishedAt}
                  </div>
                  <Link href={`/news/${article.slug}`} className="group">
                    <h2 className="text-2xl font-extrabold leading-snug group-hover:text-[#26619C] transition-colors mb-2">
                      {article.headline}
                    </h2>
                  </Link>
                  {article.subheadline && (
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {article.subheadline}
                    </p>
                  )}
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#26619C] hover:text-[#0A0A0A]"
                  >
                    <span>Read Full Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F9F7F1] border-s-4 border-[#26619C] p-6">
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#26619C] mb-1">
              {desk.capital} BUREAU STANDBY
            </p>
            <p className="text-sm text-neutral-700">
              No dispatches filed under {desk.name} yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}