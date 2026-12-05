import { defineField, defineType } from "sanity"

export default defineType({
  name: "about",
  title: "About Section",
  type: "document",
  fields: [
    defineField({
      name: "founderImage",
      title: "Founder Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "founderName",
      title: "Founder Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "founderRole",
      title: "Founder Role",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "founderLocation",
      title: "Founder Location",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "eyebrowText",
      title: "Small Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heading",
      title: "Main Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Company Description",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    ...[
      { name: "veteranOwned", title: "Veteran Owned" },
      { name: "attentionToDetail", title: "Attention to Detail" },
      { name: "locallyOwned", title: "Locally Owned" },
      { name: "ecoFriendly", title: "Eco-Friendly" },
    ].map((value) =>
      defineField({
        name: value.name,
        title: value.title,
        type: "object",
        validation: (Rule) => Rule.required(),
        fields: [
          defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required(),
          }),
          defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required(),
          }),
        ],
      })
    ),
  ],
})