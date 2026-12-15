#!/usr/bin/env bash
set -e

mkdir -p src/app/login
mkdir -p "src/app/region/[slug]"
mkdir -p src/app/region/eurasia-wide
mkdir -p src/app/region/kazakhstan
mkdir -p src/app/region/uzbekistan
mkdir -p src/app/region/kyrgyzstan
mkdir -p src/app/region/tajikistan
mkdir -p src/app/region/turkmenistan

# 1. /login
cat << 'TSX' > src/app/login/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-14">
      <div className="mx-auto max-w-[460px] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Front Page</span>
        </Link>

        <div className="border border-neutral-300 border-t-4 border-t-[#0A0A0A] bg-[#F9F7F1] p-6 sm:p-8">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-1">
            READER &amp; INSTITUTIONAL ACCESS
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight mb-2">
            Sign In to The Silk Road Wire
          </h1>
          <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
            Enter your email to receive an instant sign-in link for saved articles and daily briefing preferences.
          </p>

          {sent ? (
            <div className="bg-[#FFFFFF] border border-neutral-300 p-4 text-sm text-neutral-800">
              Sign-in link sent to <strong>{email}</strong>. Check your inbox to continue.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@domain.com"
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A0A0A] hover:bg-[#26619C] text-white font-mono text-xs font-extrabold uppercase tracking-[0.18em] py-3 transition-colors"
              >
                Continue with Email
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-neutral-200 text-xs text-neutral-600 flex items-center justify-between">
            <span>New to The Silk Road Wire?</span>
            <Link href="/subscribe" className="font-bold text-[#26619C] hover:underline">
              Subscribe Free &rarr;
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
TSX

# 2. Shared Region View Component
cat << 'TSX' > src/app/region/RegionView.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES, REGIONAL_DESKS } from "@/data/articles";

export function RegionView({ slug }: { slug: string }) {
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
      ? ARTICLES
      : ARTICLES.filter((a) => a.regionSlug === slug || a.regionSlug === "eurasia-wide");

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

        <div className="divide-y divide-neutral-200">
          {matching.map((article) => (
            <article key={article.id} className="py-7 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6">
              {article.imageUrl && (
                <div className="md:col-span-4">
                  <Link href={`/news/${article.slug}`}>
                    <img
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
      </div>
    </main>
  );
}
TSX

# 3. Dynamic + Explicit Region Routes
cat << 'TSX' > "src/app/region/[slug]/page.tsx"
import React from "react";
import { RegionView } from "../RegionView";

export default async function RegionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <RegionView slug={slug} />;
}
TSX

for REGION in eurasia-wide kazakhstan uzbekistan kyrgyzstan tajikistan turkmenistan; do
cat << TSX > "src/app/region/${REGION}/page.tsx"
import React from "react";
import { RegionView } from "../RegionView";

export default function RegionPage() {
  return <RegionView slug="${REGION}" />;
}
TSX
done

echo "All region pages and /login created successfully."
