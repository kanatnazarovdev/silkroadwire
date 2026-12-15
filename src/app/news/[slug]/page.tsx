// src/app/news/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Share2, Bookmark } from "lucide-react";
import type { NewsArticle } from "@/lib/constants";
import { getAllArticles, getArticleBySlug } from "@/lib/sanity";

export const dynamicParams = true;

export async function generateStaticParams() {
  const articles: NewsArticle[] = (await getAllArticles()) || [];
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article: NewsArticle | null = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] pb-20">
      {/* Top Category & Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-[#F9F7F1]">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 py-3 flex items-center justify-between text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 hover:text-[#0A0A0A] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Front Page</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#26619C]">
            <Link href={`/topic/${article.topicSlug}`} className="hover:underline">
              {article.topicLabel}
            </Link>
            <span className="text-neutral-300">/</span>
            <Link href={`/region/${article.regionSlug}`} className="hover:underline">
              {article.regionLabel}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Article Container */}
      <article className="mx-auto max-w-[1140px] px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Headline Header Block */}
        <header className="max-w-4xl mb-8">
          <div className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#26619C] mb-3">
            {article.topicLabel}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0A0A0A] mb-4">
            {article.headline}
          </h1>

          {article.subheadline && (
            <p className="text-lg sm:text-xl text-neutral-600 leading-snug font-normal mb-6">
              {article.subheadline}
            </p>
          )}

          {/* Bloomberg-Style Byline & Timestamp Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-neutral-200 py-3.5 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-[#0A0A0A]">
                By The Silk Road Wire Bureau
              </div>
              <div className="font-mono text-[11px] text-neutral-500">
                {article.publishedAt} • {article.readTime}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Save Article"
                className="inline-flex items-center gap-1.5 border border-neutral-300 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>
              <button
                type="button"
                aria-label="Share Article"
                className="inline-flex items-center gap-1.5 border border-neutral-300 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </header>

        {/* 12-Column Body Layout (8 cols Reading Well + 4 cols Context Rail) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT 8 COLUMNS: Lead Image, Takeaways, Article Prose */}
          <div className="lg:col-span-8">
            {article.imageUrl && (
              <figure className="mb-8">
                <img referrerPolicy="no-referrer"
                  src={article.imageUrl}
                  alt={article.headline}
                  className="w-full max-h-[460px] object-cover border border-neutral-200"
                />
                {(article.imageCaption || article.imageCredit) && (
                  <figcaption className="mt-2 font-mono text-[11px] text-neutral-500 leading-relaxed">
                    {article.imageCaption}{" "}
                    {article.imageCredit && (
                      <span className="text-neutral-400">• {article.imageCredit}</span>
                    )}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Bloomberg "In This Article / Key Takeaways" Box */}
            {article.keyFacts && article.keyFacts.length > 0 && (
              <div className="bg-[#F9F7F1] border-t-2 border-[#0A0A0A] p-5 sm:p-6 mb-8">
                <h2 className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                  Key Takeaways
                </h2>
                <ul className="space-y-2.5 text-[15px] text-neutral-900 list-disc ps-5 leading-relaxed">
                  {article.keyFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Body Copy */}
            <div className="space-y-5 text-[17px] leading-[1.75] text-neutral-900">
              {(article.body || []).map((paragraph, idx) => (
                <p key={idx}>
                  {idx === 0 && (
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] me-2">
                      {article.dateline} —
                    </span>
                  )}
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Strategic Takeaway Callout */}
            {(article.globalSignal || article.regionalImpact) && (
              <div className="mt-10 border-t-2 border-[#26619C] bg-[#F9F7F1] p-6 space-y-4">
                {article.globalSignal && (
                  <div>
                    <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A0A0A] mb-1">
                      Global Signal
                    </h3>
                    <p className="text-sm text-neutral-800 leading-relaxed">
                      {article.globalSignal}
                    </p>
                  </div>
                )}
                {article.regionalImpact && (
                  <div className="border-t border-neutral-200 pt-4">
                    <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#26619C] mb-1">
                      Regional Outlook
                    </h3>
                    <p className="text-sm text-neutral-800 leading-relaxed">
                      {article.regionalImpact}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT 4 COLUMNS: Sources, Desk Links & Newsletter */}
          <aside className="lg:col-span-4 lg:border-s border-neutral-200 lg:ps-8 space-y-8">
            {/* Corroborating Sources */}
            <div>
              <div className="border-b-2 border-[#0A0A0A] pb-2 mb-4 flex items-center justify-between">
                <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em]">
                  Reporting &amp; Sources
                </h2>
                <span className="font-mono text-[10px] text-neutral-500">
                  {(article.sources || []).length} VERIFIED
                </span>
              </div>

              <div className="divide-y divide-neutral-200">
                {(article.sources || []).map((src, idx) => (
                  <a
                    key={idx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block py-3 first:pt-0"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[#26619C]">
                      <span>{src.outlet}</span>
                      <ArrowUpRight className="h-3 w-3 text-neutral-400 group-hover:text-[#26619C]" />
                    </div>
                    <p className="text-xs font-semibold text-[#0A0A0A] group-hover:text-[#26619C] mt-1 leading-snug transition-colors">
                      {src.title}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Coverage Tags */}
            <div>
              <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] border-b border-neutral-200 pb-2 mb-3">
                Coverage Desks
              </h3>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/region/${article.regionSlug}`}
                  className="border border-neutral-300 hover:border-[#26619C] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-800 hover:text-[#26619C] transition-colors"
                >
                  {article.regionLabel}
                </Link>
                <Link
                  href={`/topic/${article.topicSlug}`}
                  className="border border-neutral-300 hover:border-[#26619C] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-800 hover:text-[#26619C] transition-colors"
                >
                  {article.topicLabel}
                </Link>
              </div>
            </div>

            {/* Newsletter Box */}
            <div className="bg-[#000000] text-white p-5 border-t-4 border-[#26619C]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A89C8] mb-1">
                DAILY BRIEFING
              </p>
              <h3 className="text-lg font-extrabold tracking-tight mb-2">
                The Morning Wire
              </h3>
              <p className="text-xs text-neutral-300 mb-4 leading-relaxed">
                Essential Eurasian trade, energy, and geopolitical reporting delivered every morning.
              </p>
              <Link
                href="/subscribe"
                className="block text-center w-full bg-[#26619C] hover:bg-[#1f5082] text-white font-mono text-xs font-extrabold uppercase tracking-widest py-2.5 transition-colors"
              >
                Sign Up Free
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}