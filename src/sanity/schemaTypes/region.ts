import { defineField, defineType } from "sanity";

export const regionType = defineType({
  name: "region",
  title: "Regional Desks",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "capital", title: "Capital", type: "string" }),
    defineField({ name: "focus", title: "Coverage Focus", type: "text", rows: 2 }),
  ],
});
