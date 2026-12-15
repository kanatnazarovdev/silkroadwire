// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { REGIONAL_DESKS, type NewsArticle } from "@/lib/constants";
import { getAllArticles } from "@/lib/sanity";

const TOPICS = [
  "middle-corridor",
  "global-signal",
  "energy-minerals",
  "diplomacy-security",
];

function parseArticleDate(publishedAt?: string): Date {
  if (!publishedAt) return new Date();
  // Convert "DEC 15, 2026 • 12:01 EST" -> "DEC 15, 2026 12:01 EST"
  const cleaned = publishedAt.replace("•", "").trim();
  const parsed = new Date(cleaned);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://silkroadwire.com";
  const articles: NewsArticle[] = (await getAllArticles()) || [];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "hourly", priority: 1.0 },
    { url: `${baseUrl}/briefs`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/subscribe`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const regionRoutes: MetadataRoute.Sitemap = [
    ...REGIONAL_DESKS.map((desk) => ({
      url: `${baseUrl}/region/${desk.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/region/eurasia-wide`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
  ];

  const topicRoutes: MetadataRoute.Sitemap = TOPICS.map((slug) => ({
    url: `${baseUrl}/topic/${slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: parseArticleDate(article.publishedAt),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...regionRoutes, ...topicRoutes, ...articleRoutes];
}