import { defineField, defineType } from "sanity";
import { LayoutGrid } from "lucide-react";

export default defineType({
  name: "grid-card",
  type: "object",
  title: "Grid Card (Bento/Arsenal)",
  icon: LayoutGrid,
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "excerpt",
      type: "text",
    }),
    defineField({
      name: "image",
      type: "image",
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "Layout", value: "layout" },
          { title: "Database", value: "database" },
          { title: "CPU", value: "cpu" },
          { title: "Globe", value: "globe" },
          { title: "Sparkles", value: "sparkles" },
        ],
      },
    }),
    defineField({
      name: "technologies",
      title: "Technologies / Badges",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "link",
      type: "link",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
    },
    prepare({ title, media }) {
      return {
        title: "Grid Card",
        subtitle: title || "No title",
        media,
      };
    },
  },
});
