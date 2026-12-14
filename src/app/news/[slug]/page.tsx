import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { createClient } from "next-sanity";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ARTICLES } from "@/data/centralAsiaData";
import CountryFlag from "@/components/layout/CountryFlag";
import JsonLd from "@/components/seo/JsonLd";
import ArticleActionBar from "@/components/news/ArticleActionBar";

export const revalidate = 60;
export const dynamicParams = true;

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "rgsy2l30",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-03-24",
  useCdn: false,
  perspective: "published",
});

type CountryCode = "KG" | "UZ" | "KZ" | "TJ" | "TM";

interface FaqItem {
  question: string;
  answer: string;
}

interface LinkMarkDef {
  _key: string;
  _type: "link";
  href: string;
}

interface SanityArticle {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  country?: string;
  countryCode?: CountryCode;
  region?: string;
  category?: string;
  readTime?: string;
  author?: string;
  publishedAt?: string;
  excerpt?: string;
  seoKeywords?: string[];
  coverImageUrl?: string;
  coverImageAlt?: string;
  coverImageCaption?: string;
  faqs?: FaqItem[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[];
}

const COUNTRY_NAMES: Record<CountryCode, string> = {
  KG: "Kyrgyzstan",
  UZ: "Uzbekistan",
  KZ: "Kazakhstan",
  TJ: "Tajikistan",
  TM: "Turkmenistan",
};

const ALL_SLUGS_QUERY = `
  *[_type in ["post", "article", "journal"] && defined(slug.current)] {
    "slug": slug.current
  }
`;

const SINGLE_ARTICLE_QUERY = `
  *[_type in ["post", "article", "journal"] && slug.current == $slug][0] {
    _id,
    title,
    subtitle,
    "slug": slug.current,
    country,
    countryCode,
    region,
    category,
    "readTime": coalesce(readTime, readingTime, "6 MIN READ"),
    "author": coalesce(author->name, author, "My Central Asia Editorial"),
    "publishedAt": coalesce(publishedAt, _createdAt),
    excerpt,
    seoKeywords,
    faqs,
    "coverImageUrl": coalesce(coverImage.asset->url, mainImage.asset->url, image.asset->url),
    "coverImageAlt": coalesce(coverImage.alt, mainImage.alt, title),
    "coverImageCaption": coalesce(coverImage.caption, mainImage.caption),
    "body": coalesce(body, content)[] {
      ...,
      _type == "image" => {
        ...,
        "url": asset->url
      }
    }
  }
`;

function resolveCountry(post: {
  country?: string;
  countryCode?: CountryCode;
  region?: string;
  category?: string;
  title?: string;
}): { country: string; countryCode: CountryCode } {
  const codeFromField = post.countryCode?.toUpperCase() as CountryCode | undefined;
  if (codeFromField && COUNTRY_NAMES[codeFromField]) {
    return {
      country: post.country || COUNTRY_NAMES[codeFromField],
      countryCode: codeFromField,
    };
  }

  const hay = `${post.country || ""} ${post.region || ""} ${post.category || ""} ${post.title || ""}`.toLowerCase();
  if (
    hay.includes("uzbek") ||
    hay.includes("bukhara") ||
    hay.includes("samarkand") ||
    hay.includes("khiva") ||
    hay.includes("tashkent")
  ) {
    return { country: "Uzbekistan", countryCode: "UZ" };
  }
  if (
    hay.includes("kazakh") ||
    hay.includes("almaty") ||
    hay.includes("astana") ||
    hay.includes("turkestan")
  ) {
    return { country: "Kazakhstan", countryCode: "KZ" };
  }
  if (
    hay.includes("tajik") ||
    hay.includes("pamir") ||
    hay.includes("dushanbe") ||
    hay.includes("panjakent")
  ) {
    return { country: "Tajikistan", countryCode: "TJ" };
  }
  if (hay.includes("turkmen") || hay.includes("merv") || hay.includes("ashgabat")) {
    return { country: "Turkmenistan", countryCode: "TM" };
  }

  return { country: post.country || "Kyrgyzstan", countryCode: "KG" };
}

function cleanLiteralEscapes(text: string): string {
  return text.replace(/\\n/g, "\n").replace(/\\r/g, "").replace(/\\"/g, '"');
}

function parseInlineMarks(line: string): {
  children: Record<string, unknown>[];
  markDefs: LinkMarkDef[];
} {
  const tokenRegex =
    /(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const tokens = line.split(tokenRegex).filter(Boolean);
  const markDefs: LinkMarkDef[] = [];
  const children: Record<string, unknown>[] = [];

  tokens.forEach((token, i) => {
    const spanKey = `span-${i}`;

    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const markKey = `link-${i}`;
      markDefs.push({
        _key: markKey,
        _type: "link",
        href: linkMatch[2],
      });
      children.push({
        _type: "span",
        _key: spanKey,
        text: linkMatch[1],
        marks: [markKey],
      });
      return;
    }

    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      children.push({
        _type: "span",
        _key: spanKey,
        text: token.slice(2, -2),
        marks: ["strong"],
      });
      return;
    }

    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      children.push({
        _type: "span",
        _key: spanKey,
        text: token.slice(1, -1),
        marks: ["em"],
      });
      return;
    }

    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      children.push({
        _type: "span",
        _key: spanKey,
        text: token.slice(1, -1),
        marks: ["code"],
      });
      return;
    }

    children.push({
      _type: "span",
      _key: spanKey,
      text: token,
      marks: [],
    });
  });

  return { children, markDefs };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function markdownToBlocks(rawText: string, baseKey: string): any[] {
  const normalized = cleanLiteralEscapes(rawText).replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const blocks: Record<string, unknown>[] = [];
  let paragraphBuffer: string[] = [];
  let idx = 0;

  const flushParagraph = () => {
    const joined = paragraphBuffer.join(" ").trim();
    paragraphBuffer = [];
    if (!joined) return;
    const { children, markDefs } = parseInlineMarks(joined);
    blocks.push({
      _type: "block",
      _key: `${baseKey}-p-${idx++}`,
      style: "normal",
      markDefs,
      children,
    });
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      continue;
    }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      flushParagraph();
      const { children, markDefs } = parseInlineMarks(h3Match[1].trim());
      blocks.push({
        _type: "block",
        _key: `${baseKey}-h3-${idx++}`,
        style: "h3",
        markDefs,
        children,
      });
      continue;
    }

    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      flushParagraph();
      const { children, markDefs } = parseInlineMarks(h2Match[1].trim());
      blocks.push({
        _type: "block",
        _key: `${baseKey}-h2-${idx++}`,
        style: "h2",
        markDefs,
        children,
      });
      continue;
    }

    const bulletMatch = line.match(/^[-*+]\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      const { children, markDefs } = parseInlineMarks(bulletMatch[1].trim());
      blocks.push({
        _type: "block",
        _key: `${baseKey}-ul-${idx++}`,
        style: "normal",
        listItem: "bullet",
        level: 1,
        markDefs,
        children,
      });
      continue;
    }

    const numberedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (numberedMatch) {
      flushParagraph();
      const { children, markDefs } = parseInlineMarks(numberedMatch[1].trim());
      blocks.push({
        _type: "block",
        _key: `${baseKey}-ol-${idx++}`,
        style: "normal",
        listItem: "number",
        level: 1,
        markDefs,
        children,
      });
      continue;
    }

    paragraphBuffer.push(line);
  }

  flushParagraph();
  return blocks;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizePortableTextBlocks(blocks?: any[]): any[] {
  if (!Array.isArray(blocks)) return [];
  const output: unknown[] = [];

  blocks.forEach((block, blockIndex) => {
    if (block?._type === "block" && Array.isArray(block.children)) {
      const hasExistingMarkDefs =
        Array.isArray(block.markDefs) && block.markDefs.length > 0;

      const fullText = block.children
        .map((child: { text?: string }) =>
          typeof child?.text === "string" ? child.text : ""
        )
        .join("");

      const hasMarkdownSyntax =
        /\\n|\n/.test(fullText) ||
        /^#{2,3}\s+/m.test(fullText) ||
        /^[-*+]\s+/m.test(fullText) ||
        /^\d+\.\s+/m.test(fullText) ||
        /\[[^\]]+\]\([^)\s]+\)/.test(fullText);

      // Only parse raw Markdown if Sanity doesn't already have native markDefs (links/annotations)
      if (
        !hasExistingMarkDefs &&
        hasMarkdownSyntax &&
        (!block.style || block.style === "normal") &&
        !block.listItem
      ) {
        output.push(
          ...markdownToBlocks(fullText, block._key || `blk-${blockIndex}`)
        );
        return;
      }

      output.push({
        ...block,
        children: block.children.map((child: { text?: string }) =>
          typeof child?.text === "string"
            ? { ...child, text: cleanLiteralEscapes(child.text) }
            : child
        ),
      });
      return;
    }

    output.push(block);
  });

  return output;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractFaqsFromBody(
  blocks?: any[],
  explicitFaqs?: FaqItem[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): { faqs: FaqItem[]; cleanedBody: any[] } {
  if (!Array.isArray(blocks)) {
    return {
      faqs: Array.isArray(explicitFaqs) ? explicitFaqs : [],
      cleanedBody: [],
    };
  }

  const extracted: FaqItem[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cleanedBody: any[] = [];
  let inFaqSection = false;
  let currentQuestion = "";
  const answerParts: string[] = [];

  const flushQuestion = () => {
    if (currentQuestion && answerParts.length > 0) {
      extracted.push({
        question: currentQuestion.trim(),
        answer: answerParts.join(" ").trim(),
      });
    }
    currentQuestion = "";
    answerParts.length = 0;
  };

  for (const block of blocks) {
    if (block?._type !== "block" || !Array.isArray(block.children)) {
      if (!inFaqSection) cleanedBody.push(block);
      continue;
    }

    const text = block.children
      .map((c: { text?: string }) => (typeof c?.text === "string" ? c.text : ""))
      .join("")
      .trim();

    if (!text) {
      if (!inFaqSection) cleanedBody.push(block);
      continue;
    }

    // Enter FAQ section on H2 or standalone FAQ heading
    if (
      (block.style === "h2" || block.style === "h3") &&
      /^(frequently asked questions|faqs?)$/i.test(text)
    ) {
      inFaqSection = true;
      continue;
    }

    // Exit FAQ section when the next major H2 section begins (e.g., Closing Perspective)
    if (inFaqSection && block.style === "h2") {
      flushQuestion();
      inFaqSection = false;
      cleanedBody.push(block);
      continue;
    }

    if (inFaqSection) {
      if (block.style === "h3" || text.endsWith("?")) {
        flushQuestion();
        currentQuestion = text.replace(/^#+\s*/, "");
      } else if (currentQuestion) {
        answerParts.push(text);
      }
      // Do not push FAQ blocks into cleanedBody
      continue;
    }

    cleanedBody.push(block);
  }

  flushQuestion();

  return {
    faqs:
      Array.isArray(explicitFaqs) && explicitFaqs.length > 0
        ? explicitFaqs
        : extracted,
    cleanedBody,
  };
}

const portableTextComponents: PortableTextComponents = {
  types: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    image: ({ value }: { value: any }) =>
      value?.url ? (
        <figure className="my-10">
          <div className="overflow-hidden border border-[#101D2E]/15 bg-[#101D2E]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value.url}
              alt={value.alt || "Editorial illustration"}
              className="w-full max-h-[540px] object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-2 font-sans text-xs text-[#101D2E]/60">
              {value.caption}
            </figcaption>
          )}
        </figure>
      ) : null,
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || value?.url;
      if (!href) return <>{children}</>;
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="underline decoration-[#B84A27]/60 underline-offset-4 text-[#0F4C81] hover:text-[#B84A27] transition-colors"
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-6 list-disc pl-6 space-y-2.5 font-serif text-lg sm:text-[20px] leading-[1.7] text-[#101D2E]/90">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-6 list-decimal pl-6 space-y-2.5 font-serif text-lg sm:text-[20px] leading-[1.7] text-[#101D2E]/90">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  block: {
    h2: ({ children }) => (
      <h2 className="pt-8 pb-1 font-serif font-bold text-2xl sm:text-3xl leading-snug text-[#101D2E] border-b border-[#101D2E]/10">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="pt-6 font-serif font-bold text-xl sm:text-2xl leading-snug text-[#101D2E]">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-2 border-[#B84A27] pl-5 font-serif italic text-xl sm:text-2xl text-[#101D2E]/85">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p>{children}</p>,
  },
};

async function getArticleBySlug(slug: string) {
  try {
    const sanityPost = await sanityClient.fetch<SanityArticle | null>(
      SINGLE_ARTICLE_QUERY,
      { slug }
    );
    if (sanityPost) {
      const resolved = resolveCountry(sanityPost);
      const normalizedBody = normalizePortableTextBlocks(sanityPost.body);
      const { faqs, cleanedBody } = extractFaqsFromBody(
        normalizedBody,
        sanityPost.faqs
      );

      return {
        source: "sanity" as const,
        title: cleanLiteralEscapes(sanityPost.title),
        subtitle: cleanLiteralEscapes(
          sanityPost.subtitle || sanityPost.excerpt || ""
        ),
        slug: sanityPost.slug,
        country: resolved.country,
        countryCode: resolved.countryCode,
        category: sanityPost.category || "FIELD JOURNAL",
        readTime: sanityPost.readTime || "6 MIN READ",
        author: sanityPost.author || "My Central Asia Editorial",
        publishedAt: sanityPost.publishedAt
          ? new Date(sanityPost.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
          : "Recent Dispatch",
        isoDate: sanityPost.publishedAt,
        excerpt: cleanLiteralEscapes(sanityPost.excerpt || ""),
        seoKeywords: sanityPost.seoKeywords,
        coverImageUrl: sanityPost.coverImageUrl,
        coverImageAlt: sanityPost.coverImageAlt || sanityPost.title,
        coverImageCaption: sanityPost.coverImageCaption,
        body: cleanedBody,
        faqs,
        content: [] as string[],
      };
    }
  } catch (err) {
    console.error("Sanity article fetch failed, checking local fallback:", err);
  }

  const local = ARTICLES.find((a) => a.slug === slug);
  if (!local) return null;

  return {
    source: "local" as const,
    ...local,
    isoDate: local.publishedAt,
    coverImageUrl: undefined,
    coverImageAlt: local.title,
    coverImageCaption: undefined,
    body: undefined,
    faqs: [] as FaqItem[],
  };
}

export async function generateStaticParams() {
  let sanitySlugs: { slug: string }[] = [];
  try {
    sanitySlugs = await sanityClient.fetch<{ slug: string }[]>(ALL_SLUGS_QUERY);
  } catch {
    sanitySlugs = [];
  }

  const combined = new Set([
    ...sanitySlugs.map((item) => item.slug),
    ...ARTICLES.map((article) => article.slug),
  ]);

  return Array.from(combined).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found | My Central Asia" };

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.seoKeywords,
    alternates: {
      canonical: `https://mycentralasia.com/news/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `https://mycentralasia.com/news/${article.slug}`,
      publishedTime: article.isoDate,
      ...(article.coverImageUrl ? { images: [article.coverImageUrl] } : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    mainEntityOfPage: `https://mycentralasia.com/news/${article.slug}`,
    ...(article.coverImageUrl ? { image: [article.coverImageUrl] } : {}),
    author: {
      "@type": "Organization",
      name: article.author || "My Central Asia Editorial",
    },
    publisher: {
      "@type": "Organization",
      name: "MyCentralAsia.com",
    },
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
      : null;

  return (
    <div className="bg-[#F5F1E8] text-[#101D2E] min-h-screen">
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Section Breadcrumb Bar */}
      <div className="border-b border-[#101D2E]/15 bg-[#EBE4D5]/55">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 py-2.5 flex items-center gap-2 text-xs">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 font-bold tracking-tight text-[#101D2E] hover:text-[#B84A27] transition-colors"
          >
            <span>Journal</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#101D2E]/50" />
            <CountryFlag code={article.countryCode} />
          </Link>
        </div>
      </div>

      {/* Main Editorial Article Container */}
      <article className="pt-12 pb-24">
        <header className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
            {article.category}
          </div>

          <h1 className="font-serif italic font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-[-0.015em] text-[#101D2E]">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="mt-5 font-serif text-xl sm:text-2xl leading-[1.45] font-normal text-[#101D2E]/75 max-w-3xl">
              {article.subtitle}
            </p>
          )}

          <ArticleActionBar
            slug={article.slug}
            title={article.title}
            category={article.category}
            country={article.country}
            publishedAt={article.publishedAt}
            readTime={article.readTime}
          />
        </header>

        {article.coverImageUrl && (
          <figure className="mx-auto max-w-6xl px-6 sm:px-8 mt-4 mb-12">
            <div className="overflow-hidden border border-[#101D2E]/15 bg-[#101D2E]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImageUrl}
                alt={article.coverImageAlt}
                className="w-full max-h-[620px] object-cover"
              />
            </div>
            {(article.coverImageCaption || article.coverImageAlt) && (
              <figcaption className="mt-2.5 text-xs leading-relaxed text-[#101D2E]/60">
                {article.coverImageCaption || article.coverImageAlt}
              </figcaption>
            )}
          </figure>
        )}

        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="mb-8 border-b border-[#101D2E]/10 pb-5">
            <div className="text-sm font-bold text-[#101D2E]">
              By {article.author}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#101D2E]/60">
              <span>Reporting from {article.country}</span>
              <span>·</span>
              <time dateTime={article.isoDate}>{article.publishedAt}</time>
            </div>
          </div>

          <div className="font-serif text-lg sm:text-[21px] leading-[1.75] text-[#101D2E]/92 space-y-6">
            {article.source === "sanity" && article.body ? (
              <PortableText
                value={article.body}
                components={portableTextComponents}
              />
            ) : (
              article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            )}
          </div>

          {/* Structured FAQ Section */}
          {article.faqs && article.faqs.length > 0 && (
            <section
              aria-labelledby="article-faq-heading"
              className="mt-14 border-t border-[#101D2E]/15 pt-10"
            >
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
                READER REFERENCE
              </div>
              <h2
                id="article-faq-heading"
                className="mt-1.5 font-serif font-bold text-2xl sm:text-3xl text-[#101D2E]"
              >
                Frequently Asked Questions
              </h2>
              <div className="mt-6 divide-y divide-[#101D2E]/12 border-y border-[#101D2E]/12">
                {article.faqs.map((faq, idx) => (
                  <details key={idx} className="group py-4" open={idx === 0}>
                    <summary className="cursor-pointer list-none font-serif font-bold text-lg sm:text-xl text-[#101D2E] flex items-baseline justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="font-mono text-xs text-[#B84A27] shrink-0">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-serif text-base sm:text-lg leading-[1.7] text-[#101D2E]/85">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Expedition Footer Note */}
          <aside className="mt-14 border-t-2 border-[#101D2E] bg-[#EBE4D5]/65 p-8">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
              FIELD EXPEDITIONS
            </div>
            <h2 className="mt-1.5 font-serif font-bold text-2xl text-[#101D2E]">
              Plan a Custom Silk Road &amp; Mountain Expedition
            </h2>
            <p className="mt-2 font-sans text-sm text-[#101D2E]/75 leading-relaxed">
              Our field operations partner, WildInKyrgyzstan.com, organizes
              private high-altitude horse treks, culinary journeys, and
              cross-border Central Asian itineraries.
            </p>
            <a
              href="https://www.wildinkyrgyzstan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-[#101D2E] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F5F1E8] uppercase hover:bg-[#B84A27] hover:text-white transition-colors"
            >
              <span>EXPLORE EXPEDITIONS</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </aside>
        </div>
      </article>
    </div>
  );
}