#!/usr/bin/env bash
set -e

echo "1. Creating directories..."
mkdir -p src/data
mkdir -p src/app/subscribe
mkdir -p src/app/briefs
mkdir -p "src/app/topic/[slug]"
mkdir -p "src/app/region/[slug]"
mkdir -p src/app/login

echo "2. Updating src/data/articles.ts with local /g20.jpg..."
cat << 'TS_EOF' > src/data/articles.ts
export interface SourceCitation {
  outlet: string;
  title: string;
  url: string;
  regionBias: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  subheadline?: string;
  dateline: string;
  regionSlug:
    | "kazakhstan"
    | "uzbekistan"
    | "kyrgyzstan"
    | "tajikistan"
    | "turkmenistan"
    | "eurasia-wide";
  regionLabel: string;
  topicSlug: "middle-corridor" | "global-signal" | "energy-minerals" | "diplomacy-security";
  topicLabel: string;
  publishedAt: string;
  readTime: string;
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
  isBreaking?: boolean;
  isLeadHero?: boolean;
  keyFacts: string[];
  globalSignal: string;
  regionalImpact: string;
  body: string[];
  sources: SourceCitation[];
}

export const REGIONAL_DESKS = [
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    capital: "ASTANA",
    focus: "Trans-Caspian corridor capacity, uranium & critical minerals, sovereign wealth allocations.",
  },
  {
    slug: "uzbekistan",
    name: "Uzbekistan",
    capital: "TASHKENT",
    focus: "Sovereign AI compute clusters, utility-scale solar, WTO accession & banking privatization.",
  },
  {
    slug: "kyrgyzstan",
    name: "Kyrgyzstan",
    capital: "BISHKEK",
    focus: "China–Kyrgyzstan–Uzbekistan railway construction, hydropower exports, cross-border transit.",
  },
  {
    slug: "tajikistan",
    name: "Tajikistan",
    capital: "DUSHANBE",
    focus: "Rogun hydropower grid synchronization, CASA-1000 power flows, Pamir border security.",
  },
  {
    slug: "turkmenistan",
    name: "Turkmenistan",
    capital: "ASHGABAT",
    focus: "Caspian gas swaps, Lapis Lazuli transit corridor, Turkmenbashi port throughput.",
  },
];

export const ARTICLES: NewsArticle[] = [
  {
    id: "g20-miami-central-asia-caucasus-2026",
    slug: "miami-g20-summit-central-asia-south-caucasus-tripp-middle-corridor",
    headline:
      "Washington Elevates Central Asia and South Caucasus at Miami G20 Ahead of Landmark Corridor Signing",
    subheadline:
      "Leaders of Kazakhstan, Uzbekistan, Azerbaijan, and Armenia join Trump in Miami to advance the TRIPP transit route and bilateral critical-mineral deals.",
    dateline: "MIAMI / ASTANA / TASHKENT",
    regionSlug: "eurasia-wide",
    regionLabel: "Eurasia & Middle Corridor",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Geopolitics",
    publishedAt: "DEC 14, 2026 • 15:45 EST",
    readTime: "4 MIN READ",
    imageUrl: "/g20.jpg",
    imageCaption:
      "Leaders convene during the 2026 G20 Summit in Miami as Washington elevates Eurasian transit and critical-mineral diplomacy.",
    imageCredit: "Official Summit Pool",
    isBreaking: true,
    isLeadHero: true,
    keyFacts: [
      "President Donald Trump invited Kazakhstan, Uzbekistan, Azerbaijan, and Armenia as special guests to the Dec. 14–15 G20 Leaders' Summit at Trump National Doral in Miami.",
      "A four-nation signing ceremony is scheduled for Tuesday, Dec. 15 at 9:00 a.m. ET to advance the Trump Route for International Peace and Prosperity (TRIPP) alongside the Middle Corridor.",
      "Kazakhstan signed the U.S.-led Artemis Accords on the summit sidelines while President Kassym-Jomart Tokayev met Secretary of State Marco Rubio and OpenAI CEO Sam Altman.",
      "Uzbekistan is tracking $9 billion in bilateral U.S. industrial, aviation, and tungsten-processing contracts under its three-year commercial program.",
    ],
    globalSignal:
      "Washington is bypassing legacy multilateral orthodoxy to lock in bilateral critical-mineral supply chains, AI compute partnerships, and non-Russian East–West transit corridors directly with Eurasian capitals.",
    regionalImpact:
      "Linking the trans-Caspian Middle Corridor with the U.S.-backed TRIPP transit link through Armenia gives Kazakh and Uzbek exporters a second westward route to Türkiye and Europe alongside Georgia—reducing Moscow and Beijing's transit leverage while elevating Astana and Tashkent into tier-one diplomatic partners.",
    body: [
      "The United States has placed Central Asia and the South Caucasus at the center of its 2026 G20 presidency in Miami, extending rare summit invitations to Kazakh President Kassym-Jomart Tokayev, Uzbek President Shavkat Mirziyoyev, Azerbaijani President Ilham Aliyev, and Armenian Prime Minister Nikol Pashinyan.",
      "On Tuesday morning, December 15, President Donald Trump is scheduled to host the four leaders for a multilateral signing ceremony advancing a declaration on regional peace and prosperity tied to the Trump Route for International Peace and Prosperity (TRIPP)—a U.S.-backed transit venture through southern Armenia designed to integrate directly with the trans-Caspian Middle Corridor.",
      "For Kazakh and Uzbek exporters moving cargo across the Caspian Sea to Baku, connecting TRIPP to the Middle Corridor creates a second westward rail-and-road artery to Türkiye and European markets alongside existing transit through Georgia.",
      "Ahead of the main plenary sessions at Trump National Doral, delegations converted diplomatic access into commercial and technological agreements. Kazakhstan formally joined the Artemis Accords on space cooperation, while Tokayev held bilateral meetings with Secretary of State Marco Rubio and OpenAI CEO Sam Altman. Uzbekistan highlighted $9 billion in bilateral commercial projects, including U.S.-backed tungsten processing pilots and joint critical-mineral exploration with Traxys and Glencore.",
      "While regional analysts note that neither Astana nor Tashkent intends to sever economic ties with Beijing or Moscow, direct inclusion at the G20 table signals a structural shift in how Washington competes for Eurasian minerals, energy corridors, and AI infrastructure.",
    ],
    sources: [
      {
        outlet: "RFE/RL",
        title: "G20 Summit In Miami Offers Spotlight For South Caucasus, Central Asia",
        url: "https://www.rferl.org/a/us-g20-central-asia-south-caucasus-summit/33918618.html",
        regionBias: "International",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Kazakhstan and Uzbekistan Pursue U.S. Deals at the Miami G20",
        url: "https://timesca.com/kazakhstan-and-uzbekistan-pursue-u-s-deals-at-the-miami-g20/",
        regionBias: "Regional",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Tokayev Meets Rubio and OpenAI’s Sam Altman Ahead of Miami G20",
        url: "https://timesca.com/tokayev-meets-rubio-and-openais-sam-altman-ahead-of-miami-g20/",
        regionBias: "Regional",
      },
      {
        outlet: "Azernews",
        title: "Baku turns G20 spotlight into $10bn-plus strategic business opportunities",
        url: "https://www.azernews.az/analysis/269120.html",
        regionBias: "South Caucasus",
      },
    ],
  },
];
TS_EOF

echo "3. Creating /subscribe page..."
cat << 'TSX_EOF' > src/app/subscribe/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function SubscribePage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Institutional / Finance");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-12 sm:py-16">
      <div className="mx-auto max-w-[680px] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Front Page</span>
        </Link>

        <div className="border-t-4 border-[#26619C] bg-[#F9F7F1] p-6 sm:p-10 border border-neutral-300">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-2">
            06:00 EST / 16:00 ASTANA • DAILY BRIEFING
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] mb-3">
            The Morning Wire
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">
            Corroborated geopolitical, energy, and Middle Corridor trade intelligence covering Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, and Turkmenistan—delivered before Western and Eurasian markets open.
          </p>

          {submitted ? (
            <div className="bg-[#FFFFFF] border border-emerald-300 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <CheckCircle2 className="h-5 w-5" />
                <span>Subscription Confirmed</span>
              </div>
              <p className="text-sm text-neutral-700">
                <strong>{email}</strong> has been added to The Morning Wire distribution list ({role}).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Work or Personal Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Sector Focus
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-4 py-3 text-sm"
                >
                  <option>Institutional / Finance</option>
                  <option>Energy, Mining &amp; Infrastructure</option>
                  <option>Policy, Diplomacy &amp; Research</option>
                  <option>Logistics &amp; Trade</option>
                  <option>General Reader</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A0A0A] hover:bg-[#26619C] text-white font-mono text-xs font-extrabold uppercase tracking-[0.18em] py-3.5 transition-colors"
              >
                Subscribe to The Morning Wire
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
TSX_EOF

echo "4. Creating /briefs page..."
cat << 'TSX_EOF' > src/app/briefs/page.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function BriefsPage() {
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
            {ARTICLES.length} PUBLISHED {ARTICLES.length === 1 ? "REPORT" : "REPORTS"}
          </span>
        </div>

        <div className="divide-y divide-neutral-200">
          {ARTICLES.map((article) => (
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
TSX_EOF

echo "5. Creating /topic/[slug]/page.tsx (Middle Corridor, Global Signal, etc.)..."
cat << 'TSX_EOF' > "src/app/topic/[slug]/page.tsx"
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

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
  const { slug } = await params;
  const meta = TOPIC_META[slug] || {
    title: slug.replace(/-/g, " ").toUpperCase(),
    description: "Verified reporting and strategic analysis from The Silk Road Wire.",
  };

  const matching = ARTICLES.filter((a) => a.topicSlug === slug);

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
TSX_EOF

echo "6. Creating /region/[slug]/page.tsx (All 5 Republics + Eurasia-Wide)..."
cat << 'TSX_EOF' > "src/app/region/[slug]/page.tsx"
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES, REGIONAL_DESKS } from "@/data/articles";

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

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
        {/* Top Region Selector Strip */}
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
TSX_EOF

echo "7. Creating /login page..."
cat << 'TSX_EOF' > src/app/login/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-12 sm:py-16">
      <div className="mx-auto max-w-[480px] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Front Page</span>
        </Link>

        <div className="border border-neutral-300 border-t-4 border-t-[#0A0A0A] bg-[#F9F7F1] p-6 sm:p-8">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-1">
            READER &amp; TERMINAL ACCESS
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight mb-2">
            Sign In to The Silk Road Wire
          </h1>
          <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
            Enter your registered email to receive a one-click sign-in link for saved articles and briefing preferences.
          </p>

          {sent ? (
            <div className="bg-[#FFFFFF] border border-neutral-300 p-4 text-sm text-neutral-800">
              Sign-in link dispatched to <strong>{email}</strong>. Check your inbox to continue.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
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
            <span>No account yet?</span>
            <Link href="/subscribe" className="font-bold text-[#26619C] hover:underline">
              Subscribe Free &rarr;
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
TSX_EOF

echo "8. Cleaning up legacy src/data/dispatches.ts if present..."
rm -f src/data/dispatches.ts

echo "Done! All routes (/subscribe, /briefs, /topic/[slug], /region/[slug], /login) and /g20.jpg are configured."
