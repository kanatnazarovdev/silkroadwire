// src/app/page.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  DISPATCHES,
  REGIONAL_DESKS,
  CORRIDOR_METRICS,
} from "@/data/dispatches";

const WATCHLIST_EVENTS = [
  {
    date: "DEC 18, 2026",
    location: "BRUSSELS",
    title: "EU–Central Asia Transport Connectivity Facility Tranche Vote",
    note: "€450M port & rolling-stock guarantee package for Aktau and Turkmenbashi.",
  },
  {
    date: "DEC 22, 2026",
    location: "ASTANA",
    title: "Kazatomprom 2027 Uranium Production & Sulfuric Acid Guidance",
    note: "Key supply signal for Western utility nuclear fuel procurement.",
  },
  {
    date: "JAN 14, 2027",
    location: "TASHKENT",
    title: "Uzbekistan Sovereign Eurobond & State Bank Privatization Roadshow",
    note: "First institutional investor briefing following Q4 sovereign rating review.",
  },
];

export default function HomePage() {
  const breaking = DISPATCHES.filter((d) => d.isBreaking);
  const hero = DISPATCHES.find((d) => d.isLeadHero) || DISPATCHES[0];

  // Left Column: Latest chronological wire dispatches
  const latestWire = DISPATCHES.filter((d) => d.id !== hero.id).slice(0, 5);

  // Center Column Secondary Grid: Distinct analytical features (no overlap with top left items)
  const centerSecondary = DISPATCHES.filter((d) => d.id !== hero.id).slice(2, 6);

  // Right Column: Deep-dive Global Signal & Energy/Minerals dossiers (different pool from top-left)
  const rightDossiers = DISPATCHES.filter(
    (d) => d.id !== hero.id && (d.topicSlug === "energy-minerals" || d.topicSlug === "diplomacy-security")
  ).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* 1. Breaking Wire Flash Ticker */}
      {breaking.length > 0 && (
        <div className="bg-[#0A0A0A] text-white border-b border-neutral-800">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-2 flex items-center gap-3 text-xs">
            <span className="bg-[#DC2626] text-white font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] px-2 py-0.5 shrink-0">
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

      {/* 2. Corridor & Market Telemetry Bar */}
      <div className="bg-[#F9F7F1] border-b border-neutral-300">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-2 flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
          {CORRIDOR_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center gap-2 shrink-0 font-mono text-[10px] tracking-wider"
            >
              <span className="text-neutral-500 font-semibold">{metric.label}:</span>
              <span className="font-extrabold text-[#0A0A0A]">{metric.value}</span>
              <span
                className={`px-1 py-0.2 text-[9px] font-bold ${
                  metric.trend === "UP"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-sky-100 text-[#26619C]"
                }`}
              >
                {metric.trend === "UP" ? "▲" : "▼"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Primary 12-Column Broadcast Newsroom Grid */}
      <section className="border-b border-neutral-300">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN (3 cols): LATEST WIRE (Red Accent) */}
          <aside className="lg:col-span-3 lg:border-e border-neutral-200 lg:pe-6 order-2 lg:order-1">
            <div className="flex items-center justify-between border-b-2 border-[#DC2626] pb-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                </span>
                <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
                  Latest Wire
                </h2>
              </div>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-400">
                REAL-TIME
              </span>
            </div>

            <div className="divide-y divide-neutral-200">
              {latestWire.map((item, idx) => (
                <article key={item.id} className="py-4 first:pt-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                    {idx < 2 && (
                      <span className="bg-[#DC2626]/10 text-[#DC2626] px-1.5 py-0.2 text-[9px] font-extrabold">
                        NEW
                      </span>
                    )}
                    <span className="text-[#DC2626]">{item.dateline}</span>
                    <span className="text-neutral-300">•</span>
                    <span className="text-neutral-500">{item.sourceCount} SRC</span>
                  </div>
                  <Link href={`/dispatch/${item.slug}`} className="group">
                    <h3 className="text-[15px] font-bold leading-snug text-[#0A0A0A] group-hover:text-[#DC2626] transition-colors">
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
                className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#DC2626] hover:text-[#0A0A0A] transition-colors"
              >
                <span>Full Chronological Feed</span>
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
                <h1 className="text-2xl sm:text-[34px] font-extrabold tracking-tight leading-[1.12] text-[#0A0A0A] group-hover:text-[#26619C] transition-colors mb-4">
                  {hero.headline}
                </h1>
              </Link>

              {/* Editorial Lead Visual */}
              {hero.imageUrl && (
                <figure className="mb-5 border border-neutral-200 bg-neutral-100">
                  <img
                    src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNQvSvU2af6rFRtJ47HR_fBDc6lMyLP0bQtTPcVZ5Tjw&s=10"}
                    alt={hero.headline}
                    className="w-full h-56 sm:h-72 object-cover"
                  />
                  {hero.imageCaption && (
                    <figcaption className="px-3 py-2 bg-[#F9F7F1] border-t border-neutral-200 font-mono text-[10px] text-neutral-600">
                      {hero.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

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
              {centerSecondary.map((item) => (
                <article
                  key={item.id}
                  className="border-b border-neutral-200 pb-5 flex flex-col justify-between"
                >
                  <div>
                    {item.imageUrl && (
                      <Link
                        href={`/dispatch/${item.slug}`}
                        className="block mb-3 overflow-hidden border border-neutral-200"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.headline}
                          className="w-full h-36 object-cover hover:scale-[1.02] transition-transform duration-300"
                        />
                      </Link>
                    )}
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

          {/* RIGHT COLUMN (3 cols): GLOBAL SIGNAL & FORWARD WATCHLIST (Distinct Content) */}
          <aside className="lg:col-span-3 lg:border-s border-neutral-200 lg:ps-6 order-3">
            {/* Section A: Deep-Dive Sector Dossiers */}
            <div className="border-b-2 border-[#26619C] pb-2 mb-4 flex items-center justify-between">
              <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#26619C]">
                Global Signal Dossiers
              </h2>
            </div>

            <div className="space-y-4 mb-7">
              {rightDossiers.map((dossier) => (
                <div key={dossier.id} className="bg-[#F9F7F1] p-4 border-s-2 border-[#26619C]">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#26619C]">
                    {dossier.topicLabel}
                  </span>
                  <Link href={`/dispatch/${dossier.slug}`}>
                    <h3 className="text-sm font-bold mt-1 mb-2 leading-snug hover:text-[#26619C] transition-colors">
                      {dossier.headline}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    <strong className="font-mono text-[10px] uppercase text-[#0A0A0A] me-1">
                      IMPACT:
                    </strong>
                    {dossier.globalSignal}
                  </p>
                </div>
              ))}
            </div>

            {/* Section B: Upcoming Geopolitical & Market Watchlist */}
            <div className="border-b-2 border-[#0A0A0A] pb-2 mb-4">
              <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em]">
                Forward Watchlist
              </h2>
            </div>

            <div className="divide-y divide-neutral-200 mb-7">
              {WATCHLIST_EVENTS.map((ev) => (
                <div key={ev.title} className="py-3 first:pt-0">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#26619C]">
                    <span>{ev.date}</span>
                    <span className="text-neutral-500">{ev.location}</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#0A0A0A] mt-1 leading-snug">
                    {ev.title}
                  </h4>
                  <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                    {ev.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Section C: Institutional Morning Wire Capture */}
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

      {/* 4. Regional Coverage Desks Directory (5 Republics) */}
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