import { defineField, defineType } from "sanity";
import { Briefcase } from "@sanity/icons";

/**
 * Description: Grid Project block schema
 * Function: Allows referencing a project document within a grid
 * Author: Emilio Torres
 */
export default defineType({
  name: "grid-project",
  title: "Grid Project",
  type: "object",
  icon: Briefcase,
  fields: [
    defineField({
      name: "project",
      title: "Project",
      type: "reference",
      to: [{ type: "project" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "project.title",
      media: "project.images.0",
    },
    prepare({ title, media }) {
      return {
        title: title || "Project",
        subtitle: "Grid Project",
        media,
      };
    },
  },
});
