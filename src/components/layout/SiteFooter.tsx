// src/components/SiteFooter.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

const COVERAGE_DESKS = [
  { name: "All Dispatches", href: "/" },
  { name: "Kazakhstan", href: "/region/kazakhstan" },
  { name: "Uzbekistan", href: "/region/uzbekistan" },
  { name: "Kyrgyzstan", href: "/region/kyrgyzstan" },
  { name: "Tajikistan", href: "/region/tajikistan" },
  { name: "Turkmenistan", href: "/region/turkmenistan" },
  { name: "Eurasia & Middle Corridor", href: "/region/eurasia-wide" },
];

const INTELLIGENCE_SECTIONS = [
  { name: "Morning Wire Briefing", href: "/briefs" },
  { name: "Regional Economy & Trade", href: "/topic/economy-trade" },
  { name: "Aviation, Visas & Connectivity", href: "/topic/travel-connectivity" },
  { name: "Geopolitics & Global Standing", href: "/topic/geopolitics" },
  // { name: "Editorial & Corroboration Standards", href: "/editorial-standards" },
];

const SOCIAL_CHANNELS = [
  // {
  //   name: "X (Twitter)",
  //   handle: "@silkroadwire",
  //   href: "https://x.com/silkroadwire",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
  //       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  //     </svg>
  //   ),
  // },
  {
    name: "Instagram",
    handle: "@silkroadwire",
    href: "https://www.instagram.com/silkroadwire",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  // {
  //   name: "Threads",
  //   handle: "@silkroadwire",
  //   href: "https://www.threads.net/@silkroadwire",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
  //       <path d="M19 12a7 7 0 1 0-7 7c4.5 0 7.5-2.5 7.5-6.5 0-3-2-5-4.8-5-2.5 0-4.2 1.7-4.2 4 0 2 1.3 3.3 3.2 3.3 1.7 0 2.8-1 3-2.6" />
  //       <path d="M15.7 11.8c.2 2.1 1.4 3.2 2.8 3.2" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "YouTube",
  //   handle: "@silkroadwire",
  //   href: "https://www.youtube.com/@silkroadwire",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
  //       <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
  //       <path d="m10 15 5-3-5-3z" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "LinkedIn",
  //   handle: "The Silk Road Wire",
  //   href: "https://www.linkedin.com/company/silk-road-wire/",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
  //       <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
  //       <rect width="4" height="12" x="2" y="9" />
  //       <circle cx="4" cy="4" r="2" />
  //     </svg>
  //   ),
  // },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#000000] text-[#FFFFFF] border-t-4 border-[#26619C]">
      {/* Top Broadcast Utility Strip */}
      <div className="border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-300">
            <span className="inline-block h-2 w-2 bg-[#26619C]" />
            <span>THE SILK ROAD WIRE — EURASIAN &amp; CENTRAL ASIAN INTELLIGENCE</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
            ASTANA • TASHKENT • BISHKEK • DUSHANBE • ASHGABAT
          </div>
        </div>
      </div>

      {/* Main 4-Column Editorial Grid */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-5 lg:border-e lg:border-neutral-800 lg:pe-8">
            <Link href="/" className="inline-block">
              <Image
                src="/sw-masthead.png"
                alt="The Silk Road Wire"
                width={260}
                height={146}
                className="h-auto w-52 object-contain"
              />
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Independent daily geopolitical, economic, and strategic wire
              translating global press signals into actionable intelligence across
              Central Asia and Eurasian trade corridors.
            </p>
            <div className="pt-1">
              <Link
                href="/briefs"
                className="inline-block bg-[#26619C] hover:bg-[#1f5082] text-white font-mono text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-2.5 transition-colors"
              >
                Subscribe to Morning Wire
              </Link>
            </div>
          </div>

          {/* Coverage Desks (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.22em] text-white uppercase border-b border-neutral-800 pb-2.5 mb-4">
              REGIONAL DESKS
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COVERAGE_DESKS.map((desk) => (
                <li key={desk.href}>
                  <Link
                    href={desk.href}
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {desk.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Intelligence Pillars (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.22em] text-white uppercase border-b border-neutral-800 pb-2.5 mb-4">
              INTELLIGENCE
            </h3>
            <ul className="space-y-2.5 text-sm">
              {INTELLIGENCE_SECTIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wire Channels & Sister Publication (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.22em] text-white uppercase border-b border-neutral-800 pb-2.5 mb-4">
                WIRE FEEDS
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SOCIAL_CHANNELS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
                    >
                      <span className="text-[#26619C]">{social.icon}</span>
                      <span>{social.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clean Sister Brand Placement */}
            <div className="border-t border-neutral-800 pt-4">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                SISTER PUBLICATION
              </span>
              <a
                href="https://mycentralasia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="text-sm font-bold text-white group-hover:text-[#26619C] transition-colors">
                  My Central Asia &rarr;
                </span>
                <span className="text-xs text-neutral-400">
                  Cultural Archive &amp; Overland Expeditions
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Monochrome Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-800 pt-6 font-mono text-[11px] tracking-[0.14em] text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} THE SILK ROAD WIRE. ALL RIGHTS RESERVED.
          </div>
          {/* <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              PRIVACY
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              TERMS
            </Link>
            <Link href="/editorial-standards" className="hover:text-white transition-colors">
              METHODOLOGY
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}