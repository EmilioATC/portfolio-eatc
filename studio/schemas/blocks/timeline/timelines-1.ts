import { defineField, defineType } from "sanity";

export default defineType({
  name: "timelines-1",
  type: "object",
  title: "Timeline Item (Experience)",
  fields: [
    defineField({
      name: "role",
      title: "Role / Title",
      type: "string",
    }),
    defineField({
      name: "company",
      title: "Company / Institution",
      type: "string",
    }),
    defineField({
      name: "period",
      title: "Period",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "colorGradient",
      title: "Color Gradient",
      type: "string",
      options: {
        list: [
          { title: "Blue -> Cyan", value: "from-[#0A5F83] to-[#89CBD0]" },
          { title: "Cyan -> Blue", value: "from-[#89CBD0] to-[#0A5F83]" },
          { title: "Dark -> Blue", value: "from-[#1E303D] to-[#0A5F83]" },
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: "role",
      subtitle: "company",
    },
  },
});
