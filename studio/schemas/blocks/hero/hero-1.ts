import { defineField, defineType } from "sanity";
import { LayoutTemplate } from "lucide-react";

export default defineType({
  name: "hero-1",
  title: "Hero (Revolutionary)",
  type: "object",
  icon: LayoutTemplate,
  fields: [
    defineField({
      name: "tagLine",
      title: "Tagline",
      type: "string",
      description: "Floating badge text, e.g., 'Desarrollador Full Stack Innovador'",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "First part of the main title, e.g., 'Creando el'",
    }),
    defineField({
      name: "highlightedWord",
      title: "Highlighted Word",
      type: "string",
      description: "Second part of the title with gradient, e.g., 'Futuro Digital'",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Main description text.",
    }),
    defineField({
      name: "body",
      title: "Body (Legacy)",
      type: "block-content",
      description: "Old content from template. Please move this to 'Description' and delete.",
    }),
    defineField({
      name: "image",
      title: "Image (Legacy)",
      type: "image",
      description: "Old image from template. No longer used in the 3D design.",
    }),
    defineField({
      name: "links",
      title: "Action Buttons",
      type: "array",
      of: [{ type: "link" }],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "GitHub", value: "github" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "Email", value: "email" },
                ],
              },
            }),
            defineField({ 
              name: "url", 
              title: "URL",
              type: "url", 
              validation: (rule) => rule.uri({ scheme: ["http", "https", "mailto"] }) 
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "codeCard",
      title: "3D Code Card Settings",
      type: "object",
      fields: [
        defineField({ name: "name", title: "Name", type: "string" }),
        defineField({ name: "passion", title: "Passion", type: "string" }),
        defineField({ name: "superpower", title: "Superpower", type: "string" }),
        defineField({ name: "mission", title: "Mission", type: "string" }),
        defineField({ name: "skills", title: "Skills", type: "array", of: [{ type: "string" }] }),
        defineField({ name: "status", title: "Status", type: "string" }),
      ],
    }),
    defineField({
      name: "stats",
      title: "Floating Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Value", type: "string", description: "e.g., '25+'" }),
            defineField({ name: "label", title: "Label", type: "string", description: "e.g., 'Proyectos'" }),
            defineField({ 
              name: "icon", 
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Star", value: "star" },
                  { title: "Trending Up", value: "trending-up" },
                  { title: "Users", value: "users" },
                ]
              }
            }),
          ],
        },
      ],
      validation: (rule) => rule.max(3),
    }),
  ],
  preview: {
    select: {
      title: "title",
      highlightedWord: "highlightedWord",
    },
    prepare({ title, highlightedWord }) {
      return {
        title: "Hero (Revolutionary)",
        subtitle: `${title || ""} ${highlightedWord || ""}`,
      };
    },
  },
});
