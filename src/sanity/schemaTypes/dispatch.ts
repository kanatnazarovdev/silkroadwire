import { defineField, defineType } from "sanity";

export const dispatchType = defineType({
  name: "dispatch",
  title: "Dispatches",
  type: "document",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "headline" }, validation: (r) => r.required() }),
    defineField({ name: "subheadline", title: "Subheadline", type: "text", rows: 2 }),
    defineField({ name: "dateline", title: "Dateline", type: "string" }),
    defineField({ name: "region", title: "Region", type: "reference", to: [{ type: "region" }] }),
    defineField({ name: "regionSlug", title: "Region Slug", type: "string" }),
    defineField({ name: "regionLabel", title: "Region Label", type: "string" }),
    defineField({ name: "topic", title: "Topic", type: "reference", to: [{ type: "topic" }] }),
    defineField({ name: "topicSlug", title: "Topic Slug", type: "string" }),
    defineField({ name: "topicLabel", title: "Topic Label", type: "string" }),
    defineField({ name: "publishedAt", title: "Published At", type: "string" }),
    defineField({ name: "readTime", title: "Read Time", type: "string" }),
    defineField({ name: "imageUrl", title: "Image URL", type: "string" }),
    defineField({ name: "imageCaption", title: "Image Caption", type: "string" }),
    defineField({ name: "imageCredit", title: "Image Credit", type: "string" }),
    defineField({ name: "isBreaking", title: "Breaking News", type: "boolean", initialValue: false }),
    defineField({ name: "isLeadHero", title: "Lead Hero", type: "boolean", initialValue: false }),
    defineField({ name: "keyFacts", title: "Key Facts", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "globalSignal", title: "Global Signal", type: "text", rows: 3 }),
    defineField({ name: "regionalImpact", title: "So What (Regional Impact)", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Body Paragraphs", type: "array", of: [{ type: "text" }] }),
    defineField({
      name: "sources",
      title: "Verified Sources",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "outlet", title: "Outlet", type: "string" },
            { name: "title", title: "Title", type: "string" },
            { name: "url", title: "URL", type: "url" },
            { name: "regionBias", title: "Region Bias", type: "string" },
          ],
        },
      ],
    }),
  ],
});
