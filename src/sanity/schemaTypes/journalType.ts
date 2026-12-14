import { defineField, defineType } from "sanity";

export const journalType = defineType({
  name: "journal",
  title: "Field Journal & Cultural Archive",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Dispatch / Article Title",
      type: "string",
      description: 'e.g., "The Nomadic Philosophy: Why the Yurt Represents the Cosmos"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle / Deck",
      type: "string",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
    }),
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      initialValue: "en",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pillar",
      title: "Editorial Pillar (Filter & Sort)",
      type: "string",
      description:
        "Used to filter and sort dispatches across History, Culture, Islamic Heritage, Food, and Tour Guides.",
      options: {
        list: [
          { title: "History", value: "history" },
          { title: "Culture", value: "culture" },
          { title: "Islamic Heritage", value: "islamic-heritage" },
          { title: "Food & Cuisine", value: "food" },
          { title: "Tour Guides", value: "tour-guides" },
        ],
        layout: "radio",
      },
      initialValue: "culture",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category Tag",
      type: "string",
      placeholder: "KYRGYZSTAN • EXPEDITION LOGISTICS",
      description: 'e.g., "KYRGYZSTAN • EXPEDITION LOGISTICS" or "UZBEKISTAN • HISTORY"',
    }),
    defineField({
      name: "countryCode",
      title: "Country Flag Code",
      type: "string",
      options: {
        list: [
          { title: "Kyrgyzstan (KG)", value: "KG" },
          { title: "Uzbekistan (UZ)", value: "UZ" },
          { title: "Kazakhstan (KZ)", value: "KZ" },
          { title: "Tajikistan (TJ)", value: "TJ" },
          { title: "Turkmenistan (TM)", value: "TM" },
        ],
      },
      initialValue: "KG",
    }),
    defineField({
      name: "issueNumber",
      title: "Issue / Volume Tag",
      type: "string",
      initialValue: "ISSUE NO. 01 — DISPATCH",
      description: 'e.g., "ISSUE NO. 01 — CULTURE" or "HERITAGE ARCHIVE"',
    }),
    defineField({
      name: "contentType",
      title: "Article Format",
      type: "string",
      options: {
        list: [
          { title: "Cultural Essay & Traditions", value: "culture" },
          { title: "Historical Deep Dive", value: "history" },
          { title: "Wilderness & Ecosystems", value: "nature" },
          { title: "Gastronomy & Culinary Heritage", value: "food" },
          { title: "Expedition Log & Field Guide", value: "guide" },
          { title: "Photo Essay / Visual Archive", value: "photo-essay" },
        ],
      },
    }),
    defineField({
      name: "historicalEra",
      title: "Historical Era (History / Islamic Heritage)",
      type: "string",
      placeholder: "8th – 15th Centuries CE · Mawarannahr",
      hidden: ({ document }) =>
        !["history", "islamic-heritage"].includes(String(document?.pillar || "")),
    }),
    defineField({
      name: "dishOrigin",
      title: "Culinary Tradition / Origin (Food)",
      type: "string",
      placeholder: "Dungan · Samarkand · Nomadic Table",
      hidden: ({ document }) => document?.pillar !== "food",
    }),
    defineField({
      name: "guideHighlights",
      title: "Route / Season / Logistics Summary (Tour Guides)",
      type: "string",
      placeholder: "June – September · 7–10 Days · Yurt Stays & 4x4",
      hidden: ({ document }) => document?.pillar !== "tour-guides",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt Text (SEO)",
        },
        {
          name: "caption",
          type: "string",
          title: "Image Caption / Photo Credit",
        },
      ],
    }),
    defineField({
      name: "excerpt",
      title: "Meta Description / Summary",
      type: "text",
      rows: 3,
      description: "Used for Google search snippets and social cards (150–160 chars).",
      validation: (Rule) => Rule.max(220),
    }),
    defineField({
      name: "region",
      title: "Geographic Focus (Optional)",
      type: "string",
      options: {
        list: [
          { title: "Kyrgyzstan — Tian Shan & Highlands", value: "kyrgyzstan" },
          { title: "Uzbekistan — Samarkand, Bukhara & Khiva", value: "uzbekistan" },
          { title: "Kazakhstan — Steppe & Altai", value: "kazakhstan" },
          { title: "Tajikistan — Pamir & Fann Mountains", value: "tajikistan" },
          { title: "Turkmenistan — Karakum & Merv", value: "turkmenistan" },
          { title: "Silk Road Regional / Multi-Country", value: "regional" },
        ],
      },
    }),
    defineField({
      name: "readTime",
      title: "Estimated Reading Time",
      type: "string",
      placeholder: "8 MIN READ",
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time (Legacy Alias)",
      type: "string",
      hidden: true,
    }),
    // Accept 'body' directly from Make.com payloads
    defineField({
      name: "body",
      title: "Article Body (from Automation)",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "caption", type: "string", title: "Caption" },
            { name: "alt", type: "string", title: "Alt Text" },
          ],
        },
      ],
    }),
    // Keep 'content' for manual studio edits
    defineField({
      name: "content",
      title: "Article Body (Studio Manual)",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "caption", type: "string", title: "Caption" },
            { name: "alt", type: "string", title: "Alt Text" },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      pillar: "pillar",
      category: "category",
      countryCode: "countryCode",
      media: "coverImage",
    },
    prepare({ title, pillar, category, countryCode, media }) {
      const pillarLabels: Record<string, string> = {
        history: "History",
        culture: "Culture",
        "islamic-heritage": "Islamic Heritage",
        food: "Food",
        "tour-guides": "Tour Guides",
      };
      const parts = [
        pillar ? pillarLabels[pillar] || pillar : null,
        countryCode || null,
        category || null,
      ].filter(Boolean);

      return {
        title,
        subtitle: parts.join(" • "),
        media,
      };
    },
  },
});