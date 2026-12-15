import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "30zsme14";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2026-03-24";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

export const sanityWriteClient = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

export const ARTICLES_QUERY = `*[_type == "dispatch"] | order(publishedAt desc) {
  "id": _id,
  "slug": slug.current,
  headline,
  subheadline,
  dateline,
  "regionSlug": coalesce(region->slug.current, regionSlug, "eurasia-wide"),
  "regionLabel": coalesce(region->title, regionLabel, "Eurasia & Middle Corridor"),
  "topicSlug": coalesce(topic->slug.current, topicSlug, "middle-corridor"),
  "topicLabel": coalesce(topic->title, topicLabel, "Middle Corridor & Geopolitics"),
  publishedAt,
  readTime,
  "imageUrl": coalesce(mainImage.asset->url, imageUrl),
  imageCaption,
  imageCredit,
  isBreaking,
  isLeadHero,
  keyFacts,
  globalSignal,
  regionalImpact,
  body,
  sources
}`;

export const ARTICLE_BY_SLUG_QUERY = `*[_type == "dispatch" && slug.current == $slug][0] {
  "id": _id,
  "slug": slug.current,
  headline,
  subheadline,
  dateline,
  "regionSlug": coalesce(region->slug.current, regionSlug, "eurasia-wide"),
  "regionLabel": coalesce(region->title, regionLabel, "Eurasia & Middle Corridor"),
  "topicSlug": coalesce(topic->slug.current, topicSlug, "middle-corridor"),
  "topicLabel": coalesce(topic->title, topicLabel, "Middle Corridor & Geopolitics"),
  publishedAt,
  readTime,
  "imageUrl": coalesce(mainImage.asset->url, imageUrl),
  imageCaption,
  imageCredit,
  isBreaking,
  isLeadHero,
  keyFacts,
  globalSignal,
  regionalImpact,
  body,
  sources
}`;

export async function getAllArticles() {
  return sanityClient.fetch(
    ARTICLES_QUERY,
    {},
    { next: { tags: ["articles"], revalidate: 60 } }
  );
}

export async function getArticleBySlug(slug: string) {
  return sanityClient.fetch(
    ARTICLE_BY_SLUG_QUERY,
    { slug },
    { next: { tags: ["articles", `article:${slug}`], revalidate: 60 } }
  );
}
