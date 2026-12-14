import CivilizationalShiftExplorer from "@/components/islamic-heritage/CivilizationalShiftExplorer";
import ScholarsArchiveGrid from "@/components/islamic-heritage/ScholarsArchiveGrid";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const SITE_URL = "https://mycentralasia.com";
const PAGE_PATH = "/islamic-heritage";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const HERO_IMAGE_URL = `${SITE_URL}/samarkandQuran.jpeg`;

export const metadata: Metadata = {
  title:
    "How Islam Reshaped Central Asia: History, Science & Culture | MyCentralAsia",
  description:
    "An archival exploration of Mawarannahr: how Islam transformed Central Asian scholarship, language, architecture, and nomadic-oasis culture from the 8th century to today.",
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title:
      "How Islam Reshaped Central Asia: History, Science & Culture | MyCentralAsia",
    description:
      "An archival exploration of Mawarannahr: how Islam transformed Central Asian scholarship, language, architecture, and nomadic-oasis culture from the 8th century to today.",
    url: PAGE_URL,
    siteName: "MyCentralAsia",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE_URL,
        width: 1200,
        height: 900,
        alt: "Samarkand Kufic Manuscript archival plate from the Mawarannahr collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "How Islam Reshaped Central Asia: History, Science & Culture | MyCentralAsia",
    description:
      "An archival exploration of Mawarannahr: how Islam transformed Central Asian scholarship, language, architecture, and nomadic-oasis culture from the 8th century to today.",
    images: [HERO_IMAGE_URL],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: "How Islam Reshaped Central Asia: History, Science & Culture",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: [
        { "@type": "Place", name: "Central Asia" },
        { "@type": "Place", name: "Transoxiana" },
        { "@type": "Place", name: "Samarkand" },
        { "@type": "Place", name: "Bukhara" },
        { "@type": "Place", name: "Turkistan" },
      ],
      inLanguage: "en",
    },
    {
      "@type": "Article",
      "@id": `${PAGE_URL}#article`,
      mainEntityOfPage: {
        "@id": PAGE_URL,
      },
      headline: "How Islam Reshaped Central Asia",
      description:
        "An archival exploration of Mawarannahr: how Islam transformed Central Asian scholarship, language, architecture, and nomadic-oasis culture from the 8th century to today.",
      image: [HERO_IMAGE_URL],
      author: {
        "@type": "Organization",
        name: "MyCentralAsia",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "MyCentralAsia",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/mycentralAsia.svg`,
        },
      },
      about: [
        { "@type": "Person", name: "Muhammad al-Bukhari" },
        { "@type": "Person", name: "Abu Mansur al-Maturidi" },
        { "@type": "Person", name: "Ibn Sina" },
        { "@type": "Person", name: "Al-Biruni" },
        { "@type": "Person", name: "Al-Khwarizmi" },
        { "@type": "Person", name: "Baha-ud-Din Naqshband" },
        { "@type": "Person", name: "Ahmad Yasawi" },
        { "@type": "Person", name: "Al-Tirmidhi" },
        { "@type": "Person", name: "Ulugh Beg" },
      ],
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Islamic Heritage",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function IslamicHeritagePage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#101D2E] selection:bg-[#B84A27]/15">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial 2-Column Hero with Architectural Girih Geometry */}
      <section className="relative overflow-hidden border-b border-[#101D2E]/15 px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#B84A27]">
              <span>Mawarannahr Archive</span>
              <span>·</span>
              <span>Cultural &amp; Intellectual History</span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight md:text-6xl">
              How Islam Reshaped Central Asia
            </h1>

            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-[#101D2E]/80 md:text-xl">
              Between the 8th and 15th centuries, the oasis cities of{" "}
              <em className="italic">Mawarannahr</em>—“the land beyond the
              river”—evolved from Silk Road trading posts into the intellectual
              engine of the Muslim world, transforming Central Asian science,
              language, architecture, and nomadic society.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#101D2E]/10 pt-6 font-mono text-xs uppercase tracking-wider text-[#101D2E]/65">
              <span>8th – 16th Century Transformation</span>
              <span>·</span>
              <span>Scholarship, Language &amp; Urbanism</span>
            </div>
          </div>

          {/* Museum-Grade Archival Plate */}
          <div className="flex flex-col items-center justify-center border border-[#101D2E]/15 bg-[#EBE4D5]/55 p-8">
            <Image
              src="/samarkandQuran.jpeg"
              alt="Samarkand Kufic Manuscript archival folio"
              width={240}
              height={240}
            />
            <div className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#101D2E]/65">
              Plate I · Samarkand Kufic Manuscript (8th–9th C.)
              <span className="mt-1 block text-[#101D2E]/45">
                Mawarannahr Archival Collection · Tashkent
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Four Structural Transformations */}
      <section className="border-b border-[#101D2E]/15 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 border-b border-[#101D2E]/15 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B84A27]">
              01 · Civilizational Shift
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal">
              Four Ways Islam Transformed the Region
            </h2>
          </div>
          <CivilizationalShiftExplorer />
        </div>
      </section>

      <ScholarsArchiveGrid />

      <section className="px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 border border-[#101D2E]/15 bg-[#EBE4D5]/50 p-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B84A27]">
              Continue Exploring the Archive
            </p>
            <h3 className="mt-1 font-serif text-2xl font-normal">
              Deep-Dive Essays on Silk Road History &amp; Central Asian Culture
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/history"
              className="border border-[#101D2E] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#101D2E] transition-colors hover:bg-[#101D2E] hover:text-[#F5F1E8]"
            >
              Silk Road History →
            </Link>
            <Link
              href="/culture"
              className="border border-[#101D2E]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#101D2E] transition-colors hover:border-[#101D2E]"
            >
              Cultural Essays →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}