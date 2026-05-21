import { defineField, defineType } from "sanity";
import { Briefcase } from "@sanity/icons";
import meta from "../blocks/shared/meta";

/**
 * Description: Project document schema
 * Function: Defines the structure for project showcase items
 * Author: Emilio Torres
 */
export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: Briefcase,
  groups: [
    {
      name: "content",
      title: "Content",
    },
    {
      name: "media",
      title: "Media",
    },
    {
      name: "settings",
      title: "Settings",
    },
    {
      name: "seo",
      title: "SEO",
    },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "settings",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      group: "settings",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "settings",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      group: "content",
      description: "A brief summary of the project for cards",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "longDescription",
      title: "Long Description",
      type: "text",
      group: "content",
      description: "Detailed description of the project",
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alternative Text",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1).error("At least one image is required"),
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      group: "content",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      group: "settings",
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
      group: "settings",
    }),
    meta,
  ],
  preview: {
    select: {
      title: "title",
      category: "category.title",
      media: "images.0",
    },
    prepare({ title, category, media }) {
      return {
        title,
        subtitle: category || "No category",
        media,
      };
    },
  },
});
