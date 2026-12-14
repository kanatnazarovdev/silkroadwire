// src/app/page.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface WireDispatch {
  id: string;
  slug: string;
  headline: string;
  dateline: string;
  regionSlug: string;
  regionLabel: string;
  topicSlug: string;
  topicLabel: string;
  sourceCount: number;
  publishedAt: string;
  readTime: string;
  isBreaking?: boolean;
  isLeadHero?: boolean;
  keyFacts: string[];
  globalSignal: string;
  soWhat: string;
}

const REGIONAL_DESKS = [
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

// Replace with Sanity GROQ query once your dataset is populated
const DISPATCHES: WireDispatch[] = [
  {
    id: "1",
    slug: "trans-caspian-corridor-cargo-volumes-surge-2026",
    headline:
      "Trans-Caspian Middle Corridor Cargo Volumes Surge 38% as European Shippers Bypass Northern Routes",
    dateline: "ASTANA / BRUSSELS",
    regionSlug: "kazakhstan",
    regionLabel: "Kazakhstan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Trade",
    sourceCount: 4,
    publishedAt: "DEC 13, 2026 • 08:30 EST",
    readTime: "4 MIN READ",
    isBreaking: true,
    isLeadHero: true,
    keyFacts: [
      "Container transit across the Aktau–Baku–Poti rail-sea corridor rose 38% year-over-year in Q4 2026.",
      "Unified digital customs manifests cut port-to-rail dwell times between Kazakhstan and Azerbaijan to under 18 hours.",
      "European logistics operators and development lenders committed $1.4B in new Caspian feeder vessels and terminal cranes.",
    ],
    globalSignal:
      "European industrial supply chains are permanently pricing geopolitical risk into northern Eurasian rail corridors, locking in multi-year freight capacity across the Caspian littoral.",
    soWhat:
      "Central Asia is shifting from a landlocked buffer zone into a primary East–West transit artery. Sustained European capital inflows into Caspian port bottlenecks reduce Moscow's transit leverage while creating immediate infrastructure and logistics demand across Kazakhstan and Uzbekistan.",
  },
  {
    id: "2",
    slug: "uzbekistan-sovereign-ai-data-center-tashkent",
    headline:
      "Uzbekistan Breaks Ground on 120MW Sovereign AI Compute Cluster Backed by Gulf Energy Capital",
    dateline: "TASHKENT / ABU DHABI",
    regionSlug: "uzbekistan",
    regionLabel: "Uzbekistan",
    topicSlug: "global-signal",
    topicLabel: "Global Signal",
    sourceCount: 3,
    publishedAt: "DEC 13, 2026 • 07:15 EST",
    readTime: "3 MIN READ",
    keyFacts: [
      "Joint venture pairs Uzbek utility-scale solar generation with hyperscale GPU infrastructure outside Tashkent.",
      "Phase one delivers 45MW of dedicated regional cloud and AI inference capacity by Q3 2027.",
    ],
    globalSignal:
      "Hyperscale compute expansion is migrating toward jurisdictions with abundant land, solar baseload power agreements, and bilateral sovereign backing.",
    soWhat:
      "Gulf sovereign funds are monetizing cheap Central Asian solar generation to power regional AI compute, positioning Tashkent as the primary digital infrastructure hub between the Middle East and Eurasia.",
  },
  {
    id: "3",
    slug: "kyrgyzstan-china-uzbekistan-railway-tunnel-milestone",
    headline:
      "China–Kyrgyzstan–Uzbekistan Railway Clears Key Fergana Mountain Tunneling Phase Ahead of Schedule",
    dateline: "BISHKEK / KASHGAR",
    regionSlug: "kyrgyzstan",
    regionLabel: "Kyrgyzstan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Trade",
    sourceCount: 5,
    publishedAt: "DEC 13, 2026 • 06:00 EST",
    readTime: "3 MIN READ",
    keyFacts: [
      "Trilateral engineering consortium completed primary geological boring along the Torugart–Jalal-Abad alignment.",
      "New rail link trims overland freight transit between western China and the Fergana Valley by seven days.",
    ],
    globalSignal:
      "Southern Eurasian rail redundancy reduces over-reliance on northern Kazakh border crossings at Dostyk and Khorgos.",
    soWhat:
      "Once operational, the CKU railway permanently alters southern Central Asian trade geography, turning Kyrgyzstan from a transit dead-end into a critical overland freight chokepoint.",
  },
  {
    id: "4",
    slug: "tajikistan-rogun-hydropower-regional-grid-export",
    headline:
      "Dushanbe Finalizes Winter Electricity Export Protocol with Tashkent and Almaty Under CASA-1000 Framework",
    dateline: "DUSHANBE / TASHKENT",
    regionSlug: "tajikistan",
    regionLabel: "Tajikistan",
    topicSlug: "global-signal",
    topicLabel: "Global Signal",
    sourceCount: 3,
    publishedAt: "DEC 12, 2026 • 18:40 EST",
    readTime: "3 MIN READ",
    keyFacts: [
      "Cross-border high-voltage synchronization stabilizes winter grid deficits across southern Uzbekistan.",
      "Water-for-energy swap agreements reduce seasonal agricultural irrigation friction in the Syr Darya basin.",
    ],
    globalSignal:
      "Upstream hydropower balancing is becoming essential to stabilize downstream solar-heavy grids across Central Asia.",
    soWhat:
      "Regional water and power interdependence is forcing pragmatic bilateral grid integration across Central Asia after decades of post-Soviet fragmentation.",
  },
  {
    id: "5",
    slug: "turkmenistan-caspian-gas-swap-azerbaijan-turkey",
    headline:
      "Ashgabat and Baku Expand Caspian Gas Swap Volumes Toward Turkish and Southeastern European Grids",
    dateline: "ASHGABAT / BAKU",
    regionSlug: "turkmenistan",
    regionLabel: "Turkmenistan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Trade",
    sourceCount: 3,
    publishedAt: "DEC 12, 2026 • 14:10 EST",
    readTime: "4 MIN READ",
    keyFacts: [
      "Trilateral swap mechanism routes up to 3.5 bcm annually without requiring immediate deep-water pipeline construction.",
      "Turkmenbashi port upgrades expand petrochemical and polymer container handling across the Caspian.",
    ],
    globalSignal:
      "Southeastern European gas buyers continue diversifying non-Russian supply molecules through Southern Gas Corridor interconnects.",
    soWhat:
      "Incremental swap agreements give Turkmenistan commercial westward export optionality while bypassing long-stalled Trans-Caspian pipeline financing hurdles.",
  },
];

export default function HomePage() {
  const breaking = DISPATCHES.filter((d) => d.isBreaking);
  const hero = DISPATCHES.find((d) => d.isLeadHero) || DISPATCHES[0];
  const wireStream = DISPATCHES.filter((d) => d.id !== hero.id);

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* 1. Breaking Wire Flash Ticker */}
      {breaking.length > 0 && (
        <div className="bg-[#0A0A0A] text-white border-b border-neutral-800">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-2 flex items-center gap-3 text-xs">
            <span className="bg-[#26619C] text-white font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] px-2 py-0.5 shrink-0">
              WIRE FLASH
            </span>
            <div className="truncate flex items-center gap-6">
              {breaking.map((item) => (
                <Link
                  key={item.id}
                  href={`/dispatch/${item.slug}`}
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

      {/* 2. Primary 12-Column Broadcast Newsroom Grid */}
      <section className="border-b border-neutral-300">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN (3 cols): Live Regional Wire Stream */}
          <aside className="lg:col-span-3 lg:border-e border-neutral-200 lg:pe-6 order-2 lg:order-1">
            <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] pb-2 mb-4">
              <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em]">
                Live Regional Wire
              </h2>
              <span className="h-2 w-2 rounded-full bg-[#26619C]" />
            </div>

            <div className="divide-y divide-neutral-200">
              {wireStream.map((item) => (
                <article key={item.id} className="py-4 first:pt-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#26619C] mb-1">
                    <span>{item.dateline}</span>
                    <span className="text-neutral-300">•</span>
                    <span className="text-neutral-500">{item.sourceCount} SOURCES</span>
                  </div>
                  <Link href={`/dispatch/${item.slug}`} className="group">
                    <h3 className="text-[15px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#26619C] transition-colors">
                      {item.headline}
                    </h3>
                  </Link>
                  <div className="mt-1.5 font-mono text-[10px] text-neutral-500">
                    {item.publishedAt}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-200">
              <Link
                href="/briefs"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#26619C] hover:text-[#0A0A0A] transition-colors"
              >
                <span>All Intelligence Briefs</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          {/* CENTER COLUMN (6 cols): Lead Dispatch + Verified Facts + Secondary Grid */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <article className="border-b border-neutral-300 pb-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#26619C] mb-2.5">
                <Link href={`/topic/${hero.topicSlug}`} className="hover:underline">
                  {hero.topicLabel}
                </Link>
                <span className="text-neutral-300">•</span>
                <span>{hero.sourceCount} CORROBORATED SOURCES</span>
                <span className="text-neutral-300">•</span>
                <span className="text-neutral-500">{hero.readTime}</span>
              </div>

              <Link href={`/dispatch/${hero.slug}`} className="group">
                <h1 className="text-2xl sm:text-[34px] font-extrabold tracking-tight leading-[1.12] text-[#0A0A0A] group-hover:text-[#26619C] transition-colors mb-5">
                  {hero.headline}
                </h1>
              </Link>

              {/* Verified Key Facts Newsprint Callout */}
              <div className="bg-[#F9F7F1] border-s-4 border-[#26619C] p-4 sm:p-5 mb-5">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A0A0A] mb-2.5">
                  {hero.dateline} — VERIFIED KEY FACTS
                </p>
                <ul className="space-y-2 text-sm text-neutral-900 list-disc ps-4 leading-relaxed">
                  {hero.keyFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </div>

              {/* Global Signal -> So What Analysis */}
              <div className="space-y-3 text-[15px] leading-relaxed text-neutral-800">
                <p>
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-neutral-900 me-2">
                    GLOBAL SIGNAL:
                  </span>
                  {hero.globalSignal}
                </p>
                <p>
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#26619C] me-2">
                    SO WHAT FOR CENTRAL ASIA:
                  </span>
                  {hero.soWhat}
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href={`/dispatch/${hero.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#26619C] hover:text-[#0A0A0A] transition-colors"
                >
                  <span>Read Full Dispatch &amp; Source Matrix</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            {/* Secondary Dispatches (2-Column Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {wireStream.slice(0, 2).map((item) => (
                <article key={item.id} className="border-b border-neutral-200 pb-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-[#26619C] mb-1.5">
                      <span>{item.regionLabel}</span>
                      <span className="text-neutral-500">{item.sourceCount} SOURCES</span>
                    </div>
                    <Link href={`/dispatch/${item.slug}`} className="group">
                      <h2 className="text-base font-bold leading-snug group-hover:text-[#26619C] transition-colors mb-2">
                        {item.headline}
                      </h2>
                    </Link>
                    <p className="text-xs text-neutral-700 leading-relaxed line-clamp-3">
                      {item.soWhat}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-neutral-100 flex items-center justify-between font-mono text-[10px] text-neutral-500">
                    <span>{item.dateline}</span>
                    <Link
                      href={`/dispatch/${item.slug}`}
                      className="font-bold text-[#0A0A0A] hover:text-[#26619C]"
                    >
                      DISPATCH &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (3 cols): Observer "So What" Briefs & Morning Wire */}
          <aside className="lg:col-span-3 lg:border-s border-neutral-200 lg:ps-6 order-3">
            <div className="border-b-2 border-[#0A0A0A] pb-2 mb-4">
              <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em]">
                Strategic &ldquo;So What&rdquo; Briefs
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              {wireStream.slice(0, 3).map((brief) => (
                <div key={brief.id} className="bg-[#F9F7F1] p-4 border border-neutral-200">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#26619C]">
                    {brief.dateline}
                  </span>
                  <Link href={`/dispatch/${brief.slug}`}>
                    <h3 className="text-sm font-bold mt-1 mb-2 leading-snug hover:text-[#26619C] transition-colors">
                      {brief.headline}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {brief.soWhat}
                  </p>
                </div>
              ))}
            </div>

            {/* Institutional Morning Wire Capture */}
            <div className="bg-[#000000] text-white p-5 border-t-4 border-[#26619C]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A89C8] mb-1">
                06:00 EST / 16:00 ASTANA
              </p>
              <h3 className="text-lg font-extrabold tracking-tight mb-2">
                THE MORNING WIRE
              </h3>
              <p className="text-xs text-neutral-300 mb-4 leading-relaxed">
                Daily corroborated Eurasian trade, energy, and geopolitical intelligence delivered before markets open.
              </p>
              <Link
                href="/subscribe"
                className="block text-center w-full bg-[#26619C] hover:bg-[#1f5082] text-white font-mono text-xs font-extrabold uppercase tracking-widest py-2.5 transition-colors"
              >
                Receive Daily Wire
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Regional Coverage Desks Directory (5 Republics) */}
      <section className="bg-[#F9F7F1] py-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-[#0A0A0A] pb-3 mb-6">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#26619C]">
                BUREAU MONITORING • CENTRAL ASIA
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                Regional Intelligence Desks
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
                  Open Desk Feed &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}