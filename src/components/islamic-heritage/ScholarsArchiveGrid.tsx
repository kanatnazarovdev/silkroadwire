"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ScholarReference {
  sourceName: string;
  sourceUrl: string;
}

interface ScholarEntry {
  id: string;
  index: string;
  name: string;
  years: string;
  origin: string;
  domain: string;
  magnumOpus: string;
  summary: string;
  image: string;
  imageAlt: string;
  plateCaption: string;
  reference: ScholarReference;
}

const SCHOLARS: ScholarEntry[] = [
  {
    id: "bukhari",
    index: "01",
    name: "Imam Muhammad al-Bukhari",
    years: "810 – 870 CE",
    origin: "Bukhara · Samarkand",
    domain: "Hadith Methodology",
    magnumOpus: "Al-Jami' al-Sahih (Sahih al-Bukhari)",
    summary:
      "Elevated historical source criticism to an exact science, verifying over 600,000 narrations across sixteen years of travel to compile Sahih al-Bukhari—establishing Central Asia as the bedrock of Sunni textual scholarship.",
    image: "/images/albukhari.jpeg",
    imageAlt: "Imam al-Bukhari heritage site near Samarkand",
    plateCaption: "Archive Plate 01 · Imam al-Bukhari Shrine, Khartang (Samarkand)",
    reference: {
      sourceName: "Encyclopaedia Britannica — al-Bukhari",
      sourceUrl: "https://www.britannica.com/biography/al-Bukhari",
    },
  },
  {
    id: "maturidi",
    index: "02",
    name: "Imam Abu Mansur al-Maturidi",
    years: "853 – 944 CE",
    origin: "Samarkand",
    domain: "Theology & Rational Inquiry",
    magnumOpus: "Kitab al-Tawhid",
    summary:
      "Developed the Maturidi school of Sunni theology in Samarkand, arguing that human reason and divine revelation are complementary—an intellectual framework that shaped Islamic thought from Anatolia to Bengal.",
    image: "/images/alMaturidi.jpeg",
    imageAlt: "Imam Abu Mansur al-Maturidi Mausoleum in Samarkand",
    plateCaption: "Archive Plate 02 · Mausoleum of Imam al-Maturidi, Samarkand",
    reference: {
      sourceName: "UNESCO — Samarkand Crossroads of Cultures",
      sourceUrl: "https://whc.unesco.org/en/list/603/",
    },
  },
  {
    id: "polymaths",
    index: "03",
    name: "Al-Khwarizmi, Al-Biruni & Ibn Sina",
    years: "9th – 11th Centuries CE",
    origin: "Khwarazm · Bukhara",
    domain: "Mathematics, Astronomy & Medicine",
    magnumOpus: "Al-Jabr · Qanun fi'l-Tibb",
    summary:
      "Supported by Samanid and Khwarazmian royal libraries, Central Asian polymaths founded algebra (al-jabr), calculated the Earth's circumference, and authored The Canon of Medicine.",
    image: "/images/ibnsina.jpeg",
    imageAlt: "Classical manuscript portrait of Ibn Sina",
    plateCaption: "Archive Plate 03 · Ibn Sina & Classical Scholarship, Bukhara",
    reference: {
      sourceName: "Stanford Encyclopedia of Philosophy — Ibn Sina (Avicenna)",
      sourceUrl: "https://plato.stanford.edu/entries/ibn-sina/",
    },
  },
  {
    id: "sufism",
    index: "04",
    name: "Baha-ud-Din Naqshband & Ahmad Yasawi",
    years: "12th – 14th Centuries CE",
    origin: "Bukhara · Turkistan",
    domain: "Spiritual Philosophy & Steppe Synthesis",
    magnumOpus: "Divan-i Hikmet · Khwajagan Lineage",
    summary:
      "Through Chagatai Turkic poetry and the principle of 'Solitude in the Crowd,' Central Asian Sufi masters bridged urban Persianate madrasas with nomadic Kazakh and Kyrgyz steppe culture.",
    image: "/images/ahmadYasawi.jpeg",
    imageAlt: "Khwaja Ahmad Yasawi heritage in Turkistan",
    plateCaption: "Archive Plate 04 · Khwaja Ahmad Yasawi & Steppe Lineage",
    reference: {
      sourceName: "UNESCO — Mausoleum of Khoja Ahmed Yasawi",
      sourceUrl: "https://whc.unesco.org/en/list/1103/",
    },
  },
  {
    id: "tirmidhi",
    index: "05",
    name: "Imam Abu Isa at-Tirmidhi",
    years: "824 – 892 CE",
    origin: "Termez (Amu Darya)",
    domain: "Hadith & Prophetic Character",
    magnumOpus: "Jami' at-Tirmidhi · Ash-Shama'il",
    summary:
      "Student of al-Bukhari who compiled Jami' at-Tirmidhi and Ash-Shama'il al-Muhammadiyya from Termez, pioneering comparative legal commentary alongside authenticated chains of narration.",
    image: "/images/Tirmidhi.jpeg",
    imageAlt: "Imam at-Tirmidhi memorial site near Termez",
    plateCaption: "Archive Plate 05 · Imam at-Tirmidhi Complex, Termez",
    reference: {
      sourceName: "Encyclopaedia Britannica — at-Tirmidhi",
      sourceUrl: "https://www.britannica.com/biography/at-Tirmidhi",
    },
  },
  {
    id: "ulugh-beg",
    index: "06",
    name: "Ulugh Beg & Al-Kashi",
    years: "1394 – 1449 CE",
    origin: "Samarkand",
    domain: "Observational Astronomy",
    magnumOpus: "Zij-i Sultani Star Catalogue",
    summary:
      "Turned Timurid Samarkand into the world's premier astronomical capital, calculating the length of the sidereal year to within 58 seconds using a 40-meter subterranean marble sextant.",
    image: "/images/alKalshi.jpeg",
    imageAlt: "Timurid astronomer-mathematician miniature portrait",
    plateCaption: "Archive Plate 06 · Timurid Astronomy & Mathematics, Samarkand",
    reference: {
      sourceName: "Encyclopaedia Britannica — Ulugh Beg",
      sourceUrl: "https://www.britannica.com/biography/Ulugh-Beg",
    },
  },
];

export default function ScholarsSplitShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  const activeScholar = SCHOLARS[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".scholar-ledger-row", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!imageRef.current || !captionRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(
      imageRef.current,
      { opacity: 0.25, scale: 1.07 },
      { opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" }
    ).fromTo(
      captionRef.current,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
      "-=0.45"
    );

    return () => {
      tl.kill();
    };
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="scholars-heading"
      className="border-b border-[#101D2E]/15 bg-[#F5F1E8]"
    >
      {/* Top Section Header Bar */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 md:pt-20 md:pb-8">
        <div className="flex flex-col justify-between gap-2.5 border-b border-[#101D2E]/15 pb-4 md:flex-row md:items-end md:pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B84A27] sm:text-xs">
              02 · Architects of Knowledge
            </p>
            <h2
              id="scholars-heading"
              className="mt-1.5 font-serif text-3xl font-normal leading-tight tracking-tight md:text-5xl"
            >
              Scholars, Jurists &amp; Polymaths of Mawarannahr
            </h2>
          </div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#101D2E]/60 sm:text-xs">
            <span className="lg:hidden">Tap any figure to view archival plate</span>
            <span className="hidden lg:inline">Select a figure to inspect archival plate</span>
          </p>
        </div>
      </div>

      {/* 50 / 50 Split on Desktop · Inline Accordion Dossier on Mobile */}
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        {/* LEFT HALF: Interactive Editorial Ledger */}
        <div className="divide-y divide-[#101D2E]/15 border-t border-[#101D2E]/15 px-4 pb-10 sm:px-6 lg:border-r lg:pr-10 lg:pb-12">
          {SCHOLARS.map((scholar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={scholar.id}
                onMouseEnter={() => {
                  if (window.innerWidth >= 1024) setActiveIndex(idx);
                }}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`scholar-ledger-row group cursor-pointer py-5 transition-opacity sm:py-6 ${
                  isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                }`}
              >
                <div className="flex items-start justify-between gap-3 sm:items-baseline sm:gap-4">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span
                      className={`shrink-0 font-mono text-xs tracking-widest transition-colors ${
                        isActive
                          ? "font-bold text-[#B84A27]"
                          : "text-[#101D2E]/45"
                      }`}
                    >
                      {scholar.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl leading-snug text-[#101D2E] sm:text-2xl md:text-[26px]">
                        {scholar.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27] sm:text-[10.5px]">
                        <span>{scholar.domain}</span>
                        <span className="text-[#101D2E]/30">·</span>
                        <span className="text-[#101D2E]/60">
                          {scholar.years}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 sm:mt-0 ${
                      isActive
                        ? "rotate-45 text-[#B84A27] lg:rotate-0 lg:translate-x-0.5 lg:-translate-y-0.5"
                        : "text-[#101D2E]/35"
                    }`}
                  />
                </div>

                {/* Expandable Dossier + Mobile Inline Photo Plate */}
                {isActive && (
                  <div className="mt-4 pl-6 sm:pl-8">
                    {/* Mobile-Only Inline Photo Card */}
                    <div className="mb-4 overflow-hidden border border-[#101D2E]/15 bg-[#101D2E] lg:hidden">
                      <div className="relative aspect-[16/10] w-full">
                        <img
                          src={scholar.image}
                          alt={scholar.imageAlt}
                          onError={(e) => {
                            e.currentTarget.src = "/images/turkistan.jpeg";
                          }}
                          className="h-full w-full object-cover object-center contrast-[1.04]"
                        />
                      </div>
                      <div className="bg-[#101D2E] px-3.5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#F5F1E8]/80">
                        {scholar.plateCaption}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#101D2E]/85">
                      {scholar.summary}
                    </p>

                    <div className="mt-3 flex flex-col gap-1 font-mono text-[10.5px] text-[#101D2E]/65 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:text-[11px]">
                      <span>
                        <strong className="uppercase text-[#101D2E]">
                          Origin:
                        </strong>{" "}
                        {scholar.origin}
                      </span>
                      <span className="hidden sm:inline">·</span>
                      <span>
                        <strong className="uppercase text-[#101D2E]">
                          Key Work:
                        </strong>{" "}
                        {scholar.magnumOpus}
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <a
                        href={scholar.reference.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#B84A27] underline decoration-[#B84A27]/40 underline-offset-4 transition-colors hover:text-[#101D2E]"
                      >
                        <span>Reference: {scholar.reference.sourceName}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT HALF: Full-Height Sticky Visual Stage (Desktop Only) */}
        <div className="relative hidden border-t border-[#101D2E]/15 bg-[#101D2E] lg:sticky lg:top-[84px] lg:block lg:h-[calc(100vh-84px)]">
          <div className="relative h-full w-full overflow-hidden">
            <img
              ref={imageRef}
              key={activeScholar.image}
              src={activeScholar.image}
              alt={activeScholar.imageAlt}
              onError={(e) => {
                e.currentTarget.src = "/images/turkistan.jpeg";
              }}
              className="h-full w-full object-cover object-center contrast-[1.04]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D2E] via-[#101D2E]/20 to-transparent" />

            <div className="absolute top-6 left-6 border border-[#F5F1E8]/25 bg-[#101D2E]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F1E8] backdrop-blur-md">
              Mawarannahr Dossier · {activeScholar.index} / 06
            </div>

            <div
              ref={captionRef}
              className="absolute bottom-0 left-0 right-0 p-10 text-[#F5F1E8]"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E07A5F]">
                {activeScholar.origin} · {activeScholar.years}
              </div>
              <div className="mt-1.5 font-serif text-3xl font-normal">
                {activeScholar.name}
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F1E8]/70">
                {activeScholar.plateCaption}
              </p>
              <cite className="mt-3 block not-italic">
                <a
                  href={activeScholar.reference.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E07A5F] underline decoration-[#E07A5F]/40 underline-offset-4 hover:text-[#F5F1E8]"
                >
                  <span>Source: {activeScholar.reference.sourceName}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </cite>
            </div>
          </div>
        </div>
      </div>

      {/* Crawl-Accessible Scholarly Reference Index */}
      <div className="border-t border-[#101D2E]/15 bg-[#EBE4D5]/45 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#101D2E]/60">
            Historical &amp; Archival Reference Links
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px]">
            {SCHOLARS.map((scholar) => (
              <li key={scholar.id}>
                <a
                  href={scholar.reference.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#101D2E]/80 underline decoration-[#101D2E]/30 underline-offset-4 transition-colors hover:text-[#B84A27]"
                >
                  <span>
                    {scholar.index} · {scholar.reference.sourceName}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}