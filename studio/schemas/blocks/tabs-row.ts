import { defineField, defineType } from "sanity";
import { PanelsTopLeft } from "lucide-react";

export default defineType({
  name: "tabs-row",
  title: "Tabs Section",
  type: "object",
  icon: PanelsTopLeft,
  fields: [
    defineField({ name: "padding", type: "section-padding" }),
    defineField({ name: "colorVariant", type: "color-variant" }),
    defineField({
      name: "tabs",
      title: "Tabs",
      type: "array",
      of: [
        {
          type: "object",
          name: "tab",
          fields: [
            defineField({ name: "label", title: "Tab Label", type: "string" }),
            defineField({
              name: "type",
              title: "Content Type",
              type: "string",
              options: {
                list: [
                  { title: "Skills (Progress Bars)", value: "skills" },
                  { title: "Timeline / Experience Cards", value: "items" },
                ],
              },
            }),
            defineField({
              name: "skills",
              title: "Skills List",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "name", title: "Skill Name", type: "string" }),
                    defineField({ 
                      name: "level", 
                      title: "Level (%)", 
                      type: "number",
                      validation: (Rule) => Rule.min(0).max(100)
                    }),
                  ],
                },
              ],
              hidden: ({ parent }) => parent?.type !== "skills",
            }),
            defineField({
              name: "items",
              title: "Items List",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "title", title: "Title", type: "string" }),
                    defineField({ name: "subtitle", title: "Subtitle / Company", type: "string" }),
                    defineField({ name: "period", title: "Period", type: "string" }),
                    defineField({ name: "description", title: "Description", type: "text" }),
                  ],
                },
              ],
              hidden: ({ parent }) => parent?.type !== "items",
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "tabs.0.label" },
    prepare({ title }) {
      return { title: "Tabs Section", subtitle: `First tab: ${title}` };
    },
  },
});
