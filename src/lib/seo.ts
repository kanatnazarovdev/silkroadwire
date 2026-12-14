// src/lib/seo.ts
import type { Metadata } from "next";

export const SITE_URL = "https://mycentralasia.com";

export function createSectionMetadata({
  title,
  description,
  path,
  ogType = "website",
  imagePath = "/turkistan.jpeg",
}: {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  imagePath?: string;
}): Metadata {
  const fullUrl = `${SITE_URL}${path}`;
  const imageUrl = `${SITE_URL}${imagePath}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: ogType,
      siteName: "My Central Asia",
      title,
      description,
      url: fullUrl,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 900,
          alt: `${title} — My Central Asia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function createBreadcrumbSchema(sectionName: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
        name: sectionName,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}