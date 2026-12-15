import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/lib/constants";
import { getAllArticles } from "@/lib/sanity";

export default async function BriefsPage() {
  const articles: NewsArticle[] = (await getAllArticles()) || [];
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-10 sm:py-14">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="border-b-2 border-[#0A0A0A] pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#DC2626] mb-1">
              CHRONOLOGICAL FEED
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Latest News &amp; Briefs
            </h1>
          </div>
          <span className="font-mono text-xs text-neutral-500">
            {articles.length} PUBLISHED {articles.length === 1 ? "REPORT" : "REPORTS"}
          </span>
        </div>

        <div className="divide-y divide-neutral-200">
          {articles.map((article) => (
            <article key={article.id} className="py-7 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-3 font-mono text-xs text-neutral-500 space-y-1">
                <div className="font-bold text-[#DC2626]">{article.dateline}</div>
                <div>{article.publishedAt}</div>
                <div className="text-[#26619C] font-bold">{article.topicLabel}</div>
              </div>

              <div className="md:col-span-9">
                <Link href={`/news/${article.slug}`} className="group">
                  <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-[#0A0A0A] group-hover:text-[#26619C] transition-colors mb-2">
                    {article.headline}
                  </h2>
                </Link>
                {article.subheadline && (
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">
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
      </div>
    </main>
  );
}
