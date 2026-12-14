"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
const LOCATION_CHAPTERS = [
  {
    id: "bukhara",
    step: "CHAPTER I",
    shortLabel: "Bukhara",
    location: "Bukhara & Zerafshan Valley",
    country: "Uzbekistan",
    coordinates: "39.7747° N, 64.4286° E",
    era: "8th – 10th Centuries CE",
    title: "From Sogdian City-States to Mawarannahr",
    body: "Before the 8th century, Central Asia was a patchwork of Sogdian, Bactrian, and Turkic principalities. Integration into the wider Islamic world connected Bukhara and the Zerafshan valley to a single intellectual and legal commonwealth stretching from Cordoba to Delhi—turning Bukhara into 'Qubbat al-Islam' (The Dome of Islam).",
    impact: "Unified legal, commercial, and scholarly networks across the Amu Darya basin.",
    image: "/images/samanid.jpeg",
    imageAlt: "10th-century Samanid Mausoleum geometric brickwork in Bukhara",
    caption: "Plate II · Samanid Mausoleum Brickwork (10th C.), Bukhara",
  },
  {
    id: "samarkand",
    step: "CHAPTER II",
    shortLabel: "Samarkand",
    location: "Samarkand",
    country: "Uzbekistan",
    coordinates: "39.6542° N, 66.9597° E",
    era: "751 – 1449 CE",
    title: "The Paper, Book & Observatory Revolution",
    body: "Following the 751 CE Battle of Talas, Samarkand mastered linen-and-hemp rag-paper production. Affordable, durable paper democratized literacy across Eurasia, enabling massive madrasa libraries, the preservation of Hadith, and later Ulugh Beg's monumental astronomical observatory.",
    impact: "Replaced scarce papyrus and parchment, powering medieval Eurasia's book economy.",
    image: "/images/ulugbegh.jpg",
    imageAlt: "Ulugh Beg Observatory and astronomical heritage in Samarkand",
    caption: "Plate III · Ulugh Beg & Samarkand Observatory (15th C.)",
  },
  {
    id: "herat-oasis",
    step: "CHAPTER III",
    shortLabel: "Timurid Courts",
    location: "Bukhara & Timurid Courts",
    country: "Mawarannahr & Khorasan",
    coordinates: "39.7681° N, 64.4556° E",
    era: "10th – 15th Centuries CE",
    title: "The Birth of New Persian & Chagatai Literature",
    body: "Far from erasing local languages, Samanid Bukhara became the cradle of New Persian literature (Rudaki, Ferdowsi), while Timurid Samarkand and Herat elevated Chagatai Turkic (Alisher Navoi) into a high literary language written in Arabic script—forging the literary foundation of modern Uzbek and Central Asian letters.",
    impact: "Arabic script catalyzed a golden age of Persian and Turkic poetry, history, and science.",
    image: "/images/AlisherNavoi.jpeg",
    imageAlt: "Alisher Navoi and Timurid Chagatai literary tradition",
    caption: "Plate IV · Alisher Navoi & Chagatai Letters (15th C.)",
  },
  {
    id: "turkistan",
    step: "CHAPTER IV",
    shortLabel: "Turkistan",
    location: "Turkistan & The Syr Darya Steppe",
    country: "Kazakhstan & Cross-Border",
    coordinates: "43.2973° N, 68.2710° E",
    era: "12th – 16th Centuries CE",
    title: "Waqf Urbanism & Steppe-Oasis Synthesis",
    body: "Islamic charitable endowments (waqf) funded madrasas, caravanserais, and shrines that anchored both settled cities and nomadic routes. Along the Syr Darya frontier in Turkistan, Khwaja Ahmad Yasawi's Turkic wisdom poetry bridged Hanafi jurisprudence with nomadic Kazakh and Kyrgyz steppe traditions.",
    impact: "Linked nomadic steppe society and oasis madrasas through shared spiritual and civic institutions.",
    image: "/images/turkistan.jpeg",
    imageAlt: "Mausoleum of Khoja Ahmed Yasawi in Turkistan, Kazakhstan",
    caption: "Plate V · Mausoleum of Khoja Ahmed Yasawi (14th C.), Turkistan",
  },
];



export default function CivilizationalShiftExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = LOCATION_CHAPTERS[activeIndex];
  const isLast = activeIndex === LOCATION_CHAPTERS.length - 1;
  const nextChapter =
    LOCATION_CHAPTERS[(activeIndex + 1) % LOCATION_CHAPTERS.length];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? LOCATION_CHAPTERS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === LOCATION_CHAPTERS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="overflow-x-hidden border-b border-[#101D2E]/15 px-4 py-12 sm:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-6 border-b border-[#101D2E]/15 pb-4 md:mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B84A27] sm:text-xs">
            01 · Civilizational Shift · Explore by Location
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-normal leading-tight md:text-4xl">
            Four Ways Islam Transformed the Region
          </h2>
        </div>

        {/* 2x2 Grid on Mobile (zero horizontal bleed), Flex Pills on Desktop */}
        <div
          role="tablist"
          aria-label="Explore historical transformation by location"
          className="mb-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:mb-8 md:gap-2.5"
        >
          {LOCATION_CHAPTERS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex min-w-0 items-center gap-1.5 border px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.1em] transition-all sm:px-4 sm:text-[11px] sm:tracking-[0.14em] ${
                  isSelected
                    ? "border-[#101D2E] bg-[#101D2E] text-[#F5F1E8] shadow-xs"
                    : "border-[#101D2E]/20 bg-[#EBE4D5]/55 text-[#101D2E]/75 hover:border-[#B84A27] hover:text-[#101D2E]"
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isSelected ? "text-[#E07A5F]" : "text-[#B84A27]"
                  }`}
                />
                <span className="truncate sm:hidden">
                  0{idx + 1} · {item.shortLabel}
                </span>
                <span className="hidden sm:inline">
                  0{idx + 1} · {item.location}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Location Card: min-w-0 prevents CSS grid blowout on narrow phones */}
        <div className="grid w-full min-w-0 items-stretch gap-6 overflow-hidden border border-[#101D2E]/15 bg-[#EBE4D5]/35 p-4 sm:p-6 md:gap-8 md:p-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Archival Photo Plate (Top on mobile, Right on desktop) */}
          <div className="order-first min-w-0 flex flex-col justify-between border border-[#101D2E]/15 bg-[#F5F1E8] p-3 sm:p-4 lg:order-last">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#101D2E]/10 bg-[#101D2E] sm:aspect-[4/3]">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="h-full w-full object-cover transition-all duration-500 contrast-[1.03] sepia-[0.1]"
              />
            </div>
            <div className="mt-3 flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#101D2E]/65 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="break-words">{current.caption}</span>
              <span className="shrink-0 text-[#B84A27]">{current.country}</span>
            </div>
          </div>

          {/* Narrative Column (Bottom on mobile, Left on desktop) */}
          <div className="min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B84A27] sm:text-[11px]">
                <span>{current.step}</span>
                <span>·</span>
                <span>{current.era}</span>
                <span className="hidden sm:inline">·</span>
                <span className="w-full text-[#101D2E]/55 sm:w-auto">
                  {current.coordinates}
                </span>
              </div>

              <h3 className="mt-2.5 font-serif text-2xl font-normal leading-snug break-words md:mt-3 md:text-3xl">
                {current.title}
              </h3>

              <p className="mt-3.5 font-serif text-[15.5px] leading-relaxed text-[#101D2E]/85 sm:text-base md:mt-4 md:text-lg">
                {current.body}
              </p>

              <div className="mt-5 border-l-2 border-[#B84A27] py-1 pl-3.5 sm:mt-6 sm:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#101D2E]/55">
                  Structural Legacy
                </div>
                <p className="mt-1 text-sm font-medium text-[#101D2E]">
                  {current.impact}
                </p>
              </div>
            </div>

            {/* Bottom Step-Forward Controls (Compact on 360px screens) */}
            <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#101D2E]/15 pt-4 sm:mt-8 sm:pt-5">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex shrink-0 items-center gap-1 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#101D2E]/75 transition-colors hover:text-[#101D2E] sm:gap-1.5 sm:text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#101D2E]/50 sm:text-[11px]">
                {activeIndex + 1} / {LOCATION_CHAPTERS.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-w-0 items-center gap-1.5 bg-[#B84A27] px-3 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90 sm:px-4 sm:text-xs"
              >
                <span className="truncate">
                  {isLast ? "Restart: Bukhara" : `Next: ${nextChapter.shortLabel}`}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}