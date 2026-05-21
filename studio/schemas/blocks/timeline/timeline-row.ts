import { defineField, defineType } from "sanity";
import { ArrowDownNarrowWide } from "lucide-react";

export default defineType({
  name: "timeline-row",
  type: "object",
  title: "Timeline Row (Experience)",
  description: "Row of Timeline Sections",
  icon: ArrowDownNarrowWide,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Section Title, e.g., 'Trayectoria Profesional'",
    }),
    defineField({
      name: "icon",
      type: "string",
      description: "Icon name, e.g., 'briefcase'",
      options: {
        list: [
          { title: "Briefcase", value: "briefcase" },
          { title: "Graduation Cap", value: "graduation-cap" },
          { title: "Star", value: "star" },
        ],
      },
    }),
    defineField({
      name: "padding",
      type: "section-padding",
    }),
    defineField({
      name: "colorVariant",
      type: "color-variant",
      description: "Select a background color variant",
    }),
    defineField({
      name: "timelines",
      type: "array",
      of: [{ type: "timelines-1" }],
      options: {
        insertMenu: {
          views: [
            {
              name: "grid",
              previewImageUrl: (block) => `/sanity/preview/${block}.jpg`,
            },
            { name: "list" },
          ],
        },
      },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "timelines.0.role",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Timeline Row",
        subtitle,
      };
    },
  },
});
