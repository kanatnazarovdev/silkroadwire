import { defineField, defineType } from "sanity";

export const topicType = defineType({
  name: "topic",
  title: "Topics",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
  ],
});
