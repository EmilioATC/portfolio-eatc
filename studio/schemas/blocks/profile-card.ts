import { defineField, defineType } from "sanity";
import { User } from "lucide-react";

export default defineType({
  name: "profile-card",
  title: "Profile Card",
  type: "object",
  icon: User,
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "role", title: "Role / Title", type: "string" }),
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "workspaceImage",
      title: "Workspace Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "bio", title: "Bio / Description", type: "text" }),
    defineField({
      name: "infoItems",
      title: "Contact / Info Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Map Pin", value: "map-pin" },
                  { title: "Mail", value: "mail" },
                  { title: "Briefcase", value: "briefcase" },
                  { title: "Graduation Cap", value: "graduation-cap" },
                  { title: "Award", value: "award" },
                  { title: "Phone", value: "phone" },
                ],
              },
            }),
          ],
        },
      ],
    }),
    defineField({ name: "philosophy", title: "My Philosophy", type: "text" }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
