// src/app/page.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { REGIONAL_DESKS, type NewsArticle } from "@/lib/constants";
import { getAllArticles } from "@/lib/sanity";

export default async function HomePage() {
  const articles: NewsArticle[] = (await getAllArticles()) || [];
  const breaking = articles.filter((a) => a.isBreaking);
  const hero = articles.find((a) => a.isLeadHero) || articles[0];
  const secondaryArticles = hero ? articles.filter((a) => a.id !== hero.id) : [];

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* 1. Breaking News Ticker */}
      {breaking.length > 0 && (
        <div className="bg-[#0A0A0A] text-white border-b border-neutral-800">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-2 flex items-center gap-3 text-xs">
            <span className="bg-[#DC2626] text-white font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] px-2 py-0.5 shrink-0">
              BREAKING
            </span>
            <div className="truncate flex items-center gap-6">
              {breaking.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="hover:underline truncate font-medium"
                >
                  <strong className="text-neutral-400 me-1.5 font-mono">{item.dateline}:</strong>
                  {item.headline}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. Clean 2-Column Newsroom Grid */}
      <section className="border-b border-neutral-300">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT SIDEBAR (4 cols): Chronological Latest News */}
          <aside className="lg:col-span-4 lg:border-e border-neutral-200 lg:pe-8 order-2 lg:order-1">
            <div className="lg:sticky lg:top-20">
              <div className="flex items-center justify-between border-b-2 border-[#DC2626] pb-2.5 mb-5">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                  </span>
                  <h2 className="font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
                    Latest News
                  </h2>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  LIVE
                </span>
              </div>

              {articles.length > 0 ? (
                <div className="divide-y divide-neutral-200">
                  {articles.map((item, idx) => (
                    <article key={item.id} className="py-4 first:pt-0">
                      <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider mb-1.5">
                        {idx === 0 && (
                          <span className="bg-[#DC2626]/10 text-[#DC2626] px-1.5 py-0.5 text-[9px] font-extrabold">
                            NEW
                          </span>
                        )}
                        <span className="text-[#DC2626]">{item.dateline}</span>
                      </div>
                      <Link href={`/news/${item.slug}`} className="group">
                        <h3 className="text-base font-bold leading-snug text-[#0A0A0A] group-hover:text-[#DC2626] transition-colors">
                          {item.headline}
                        </h3>
                      </Link>
                      <div className="mt-2 font-mono text-[10px] text-neutral-500">
                        {item.publishedAt}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Awaiting live wire dispatches from Astana, Tashkent, Bishkek, Dushanbe, and Ashgabat.
                </p>
              )}

              {/* Compact Morning Wire Box */}
              <div className="mt-8 bg-[#000000] text-white p-5 border-t-4 border-[#26619C]">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A89C8] mb-1">
                  06:00 EST / 16:00 ASTANA
                </p>
                <h3 className="text-base font-extrabold tracking-tight mb-1.5">
                  THE MORNING WIRE
                </h3>
                <p className="text-xs text-neutral-300 mb-4 leading-relaxed">
                  Daily Eurasian trade, energy, and geopolitical reporting delivered before markets open.
                </p>
                <Link
                  href="/subscribe"
                  className="block text-center w-full bg-[#26619C] hover:bg-[#1f5082] text-white font-mono text-[11px] font-extrabold uppercase tracking-widest py-2.5 transition-colors"
                >
                  Subscribe Free
                </Link>
              </div>
            </div>
          </aside>

          {/* MAIN EDITORIAL FEED (8 cols) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            {hero ? (
              <article>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#26619C] mb-3">
                  <Link href={`/topic/${hero.topicSlug}`} className="hover:underline">
                    {hero.topicLabel}
                  </Link>
                  <span className="text-neutral-300">•</span>
                  <span className="text-neutral-500">{hero.publishedAt}</span>
                  <span className="text-neutral-300">•</span>
                  <span className="text-neutral-500">{hero.readTime}</span>
                </div>

                <Link href={`/news/${hero.slug}`} className="group">
                  <h1 className="text-3xl sm:text-[40px] font-extrabold tracking-tight leading-[1.1] text-[#0A0A0A] group-hover:text-[#26619C] transition-colors mb-4">
                    {hero.headline}
                  </h1>
                </Link>

                {hero.subheadline && (
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-6 max-w-3xl">
                    {hero.subheadline}
                  </p>
                )}

                {hero.imageUrl && (
                  <figure className="mb-6 border border-neutral-200 bg-neutral-100">
                    <Link href={`/news/${hero.slug}`}>
                      <img referrerPolicy="no-referrer"
                        src={hero.imageUrl}
                        alt={hero.headline}
                        className="w-full h-64 sm:h-[380px] object-cover"
                      />
                    </Link>
                    {hero.imageCaption && (
                      <figcaption className="px-4 py-2.5 bg-[#F9F7F1] border-t border-neutral-200 font-mono text-[11px] text-neutral-600">
                        {hero.imageCaption}{" "}
                        {hero.imageCredit && (
                          <span className="text-neutral-400">• {hero.imageCredit}</span>
                        )}
                      </figcaption>
                    )}
                  </figure>
                )}

                {hero.keyFacts && hero.keyFacts.length > 0 && (
                  <div className="bg-[#F9F7F1] border-s-4 border-[#26619C] p-5 sm:p-6 mb-6">
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A0A0A] mb-2.5">
                      {hero.dateline} — AT A GLANCE
                    </p>
                    <ul className="space-y-2 text-sm sm:text-[15px] text-neutral-900 list-disc ps-4 leading-relaxed">
                      {hero.keyFacts.slice(0, 3).map((fact, idx) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <Link
                    href={`/news/${hero.slug}`}
                    className="inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-[#26619C] text-white font-mono text-xs font-extrabold uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <span className="font-mono text-xs text-neutral-500">
                    {(hero.sources || []).length} Verified Sources
                  </span>
                </div>
              </article>
            ) : (
              <div className="bg-[#F9F7F1] border-s-4 border-[#26619C] p-8">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#26619C] mb-2">
                  LIVE WIRE STANDBY
                </p>
                <h1 className="text-2xl font-extrabold text-[#0A0A0A] mb-2">
                  Bureau Feed Ready
                </h1>
                <p className="text-sm text-neutral-600">
                  Approve a draft in your Telegram editorial bot to publish the next report automatically.
                </p>
              </div>
            )}

            {/* Secondary Stories Grid */}
            {secondaryArticles.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 mt-10 border-t border-neutral-300">
                {secondaryArticles.map((item) => (
                  <article key={item.id} className="border-b border-neutral-200 pb-6 flex flex-col justify-between">
                    <div>
                      {item.imageUrl && (
                        <Link href={`/news/${item.slug}`} className="block mb-3.5 overflow-hidden border border-neutral-200">
                          <img referrerPolicy="no-referrer"
                            src={item.imageUrl}
                            alt={item.headline}
                            className="w-full h-44 object-cover hover:scale-[1.02] transition-transform duration-300"
                          />
                        </Link>
                      )}
                      <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#26619C] mb-1.5">
                        {item.regionLabel}
                      </div>
                      <Link href={`/news/${item.slug}`} className="group">
                        <h2 className="text-lg font-bold leading-snug group-hover:text-[#26619C] transition-colors mb-2">
                          {item.headline}
                        </h2>
                      </Link>
                      {item.subheadline && (
                        <p className="text-sm text-neutral-600 leading-relaxed line-clamp-2">
                          {item.subheadline}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between font-mono text-[10px] text-neutral-500">
                      <span>{item.publishedAt}</span>
                      <Link href={`/news/${item.slug}`} className="font-bold text-[#0A0A0A] hover:text-[#26619C]">
                        READ &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Regional Coverage Desks Directory */}
      <section className="bg-[#F9F7F1] py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-[#0A0A0A] pb-3 mb-6">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#26619C]">
                BUREAU MONITORING • CENTRAL ASIA
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                Regional Desks
              </h2>
            </div>
            <Link
              href="/region/eurasia-wide"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#26619C] hover:text-[#0A0A0A]"
            >
              <span>Eurasia &amp; Middle Corridor</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {REGIONAL_DESKS.map((desk) => (
              <Link
                key={desk.slug}
                href={`/region/${desk.slug}`}
                className="group bg-[#FFFFFF] border border-neutral-300 hover:border-[#26619C] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.16em] text-[#26619C]">
                    <span>{desk.capital}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-[#26619C] transition-colors" />
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-[#0A0A0A] group-hover:text-[#26619C] transition-colors">
                    {desk.name}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-700 leading-relaxed">
                    {desk.focus}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-neutral-200 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500 group-hover:text-[#0A0A0A]">
                  Open Desk &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}