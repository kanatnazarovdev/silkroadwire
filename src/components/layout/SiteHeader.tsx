// src/components/SiteHeader.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const REGIONAL_DESKS = [
  { name: "Kazakhstan", href: "/region/kazakhstan" },
  { name: "Uzbekistan", href: "/region/uzbekistan" },
  { name: "Kyrgyzstan", href: "/region/kyrgyzstan" },
  { name: "Tajikistan", href: "/region/tajikistan" },
  { name: "Turkmenistan", href: "/region/turkmenistan" },
];

export default function SiteHeader() {
  const [regionsOpen, setRegionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full bg-[#000000]/95 backdrop-blur-sm text-[#FFFFFF] border-b transition-shadow duration-200 ${
          scrolled
            ? "border-neutral-800 shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
            : "border-neutral-900"
        }`}
      >
        {/* Top 3px Samarkand Lapis Lazuli Accent Rule */}
        <div className="h-[3px] w-full bg-[#26619C]" />

        {/* Single-Row Broadcast Bar (Nav Left | Logo Center | Actions Right) */}
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 h-14 grid grid-cols-3 items-center">
          {/* LEFT: Primary Navigation Links (or Mobile Menu Button) */}
          <div className="flex items-center">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-5 text-[13px] font-semibold tracking-tight"
            >
              <Link href="/" className="text-white hover:text-neutral-300 transition-colors">
                News
              </Link>

              {/* Dropdown: Central Asia Countries */}
              <div
                className="relative"
                onMouseEnter={() => setRegionsOpen(true)}
                onMouseLeave={() => setRegionsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setRegionsOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-neutral-200 hover:text-white transition-colors py-3"
                >
                  <span>Central Asia</span>
                  <svg className="h-3.5 w-3.5 text-neutral-400" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {regionsOpen && (
                  <div className="absolute left-0 top-full w-48 bg-[#0A0A0A] border border-neutral-800 shadow-2xl py-1.5 z-50">
                    {REGIONAL_DESKS.map((country) => (
                      <Link
                        key={country.href}
                        href={country.href}
                        className="block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:bg-[#26619C] hover:text-white transition-colors"
                      >
                        {country.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/briefs" className="text-neutral-200 hover:text-white transition-colors">
                Briefs
              </Link>

              <Link href="/region/eurasia-wide" className="text-neutral-200 hover:text-white transition-colors">
                Middle Corridor
              </Link>

              <Link
                href="/topic/global-signal"
                className="text-[#4A89C8] hover:text-white font-bold transition-colors"
              >
                Global Signal
              </Link>
            </nav>

            {/* Mobile / Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="hidden sm:inline">Sections</span>
            </button>
          </div>

          {/* CENTER: Centered Compact Masthead Logo */}
          <div className="flex justify-center">
            <Link href="/" aria-label="The Silk Road Wire Home" className="block">
              <Image
                src="/swlogo-cropped.svg"
                alt="The Silk Road Wire"
                width={185}
                height={40}
                priority
                unoptimized
                className="h-8 sm:h-9 w-auto"
              />
            </Link>
          </div>

          {/* RIGHT: Utility & Auth Actions */}
          <div className="flex items-center justify-end gap-4 sm:gap-5">
            <Link
              href="/briefs"
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Morning Wire</span>
            </Link>

            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <span className="hidden sm:inline">Search</span>
            </Link>

            <Link
              href="/login"
              className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-white hover:text-neutral-300 transition-colors"
            >
              LOG IN
            </Link>

            <Link
              href="/subscribe"
              className="bg-[#26619C] hover:bg-[#1f5082] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-2 transition-colors"
            >
              SIGN UP
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0A0A] border-t border-neutral-800 px-4 py-4 space-y-3 text-sm font-semibold">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">
              News
            </Link>
            <Link href="/briefs" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-neutral-300">
              Intelligence Briefs
            </Link>
            <Link href="/region/eurasia-wide" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-neutral-300">
              Middle Corridor
            </Link>
            <Link href="/topic/global-signal" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#4A89C8] font-bold">
              Global Signal
            </Link>
            <div className="border-t border-neutral-800 pt-2 grid grid-cols-2 gap-2">
              {REGIONAL_DESKS.map((country) => (
                <Link
                  key={country.href}
                  href={country.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white py-1"
                >
                  {country.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Spacer matching exact header height (3px bar + 56px nav + 1px border = 60px) */}
      <div aria-hidden="true" className="h-[60px] w-full bg-[#000000]" />
    </>
  );
}