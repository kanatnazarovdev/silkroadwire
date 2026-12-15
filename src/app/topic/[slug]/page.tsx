import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/lib/constants";
import { getAllArticles } from "@/lib/sanity";

const TOPIC_META: Record<string, { title: string; description: string }> = {
  "middle-corridor": {
    title: "Middle Corridor & Transit Infrastructure",
    description:
      "Trans-Caspian International Transport Route capacity, rail modernization, Caspian port throughput, and East–West logistics corridors.",
  },
  "global-signal": {
    title: "Global Signal",
    description:
      "How major-power diplomacy, sanctions architecture, sovereign capital flows, and AI infrastructure reshape Central Asia.",
  },
  "energy-minerals": {
    title: "Energy & Critical Minerals",
    description:
      "Uranium supply, rare earths, tungsten processing, Caspian hydrocarbons, and regional grid expansion.",
  },
  "diplomacy-security": {
    title: "Diplomacy & Regional Security",
    description:
      "Bilateral summits, border delimitation treaties, C5+1 engagements, and Eurasian strategic alignments.",
  },
};

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const articles: NewsArticle[] = (await getAllArticles()) || [];
  const { slug } = await params;
  const meta = TOPIC_META[slug] || {
    title: slug.replace(/-/g, " ").toUpperCase(),
    description: "Verified reporting and strategic analysis from The Silk Road Wire.",
  };

  const matching = articles.filter((a) => a.topicSlug === slug);

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-10 sm:py-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="border-b-2 border-[#0A0A0A] pb-5 mb-8">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-1.5">
            COVERAGE VERTICAL
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-3xl">
            {meta.description}
          </p>
        </div>

        {matching.length > 0 ? (
          <div className="divide-y divide-neutral-200">
            {matching.map((article) => (
              <article key={article.id} className="py-7 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6">
                {article.imageUrl && (
                  <div className="md:col-span-4">
                    <Link href={`/news/${article.slug}`}>
                      <img referrerPolicy="no-referrer"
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
          <div className="bg-[#F9F7F1] border border-neutral-200 p-8">
            <h2 className="text-lg font-bold mb-1">Active Desk Monitoring</h2>
            <p className="text-sm text-neutral-600 mb-4">
              No standalone articles filed under this desk yet. View the latest front-page coverage in the meantime.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#26619C] hover:underline"
            >
              <span>Return to Front Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
