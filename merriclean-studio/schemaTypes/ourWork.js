import { defineField, defineType } from "sanity"

export default defineType({
  name: "ourWork",
  title: "Our Work Section",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Section Label",
      type: "string",
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: "heading",
      title: "Section Heading",
      type: "string",
      validation: (Rule) => Rule.required().max(65),
    }),
    defineField({
      name: "subheading",
      title: "Section Subheading",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(250),
    }),
    ...[
      { name: "projectOne", title: "First Project" },
      { name: "projectTwo", title: "Second Project" },
      { name: "projectThree", title: "Third Project" },
    ].map((value) =>
      defineField({
        name: value.name,
        title: value.title,
        type: "object",
        validation: (Rule) => Rule.required(),
        fields: [
          defineField({
            name: "beforeImage",
            title: "Before Image",
            type: "image",
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
          }),
          defineField({
            name: "beforeImageAlt",
            title: "Before Image Description",
            type: "string",
            validation: (Rule) => Rule.required().max(125),
          }),
          defineField({
            name: "afterImage",
            title: "After Image",
            type: "image",
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
          }),
          defineField({
            name: "afterImageAlt",
            title: "After Image Description",
            type: "string",
            validation: (Rule) => Rule.required().max(125),
          }),
          defineField({
            name: "category",
            title: "Project Category",
            type: "string",
            validation: (Rule) => Rule.required().max(35),
          }),
          defineField({
            name: "heading",
            title: "Project Heading",
            type: "string",
            validation: (Rule) => Rule.required().max(65),
          }),
          defineField({
            name: "description",
            title: "Project Description",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required().max(200),
          }),
          defineField({
            name: "featureOne",
            title: "First Project Highlight",
            type: "string",
            validation: (Rule) => Rule.required().max(75),
          }),
          defineField({
            name: "featureTwo",
            title: "Second Project Highlight",
            type: "string",
            validation: (Rule) => Rule.required().max(75),
          }),
        ],
      })
    ),
    ...[
      {
        name: "yearsOfExperience",
        title: "Years of Experience",
      },
      {
        name: "commitmentToQuality",
        title: "Commitment to Quality",
      },
      {
        name: "propertiesCleaned",
        title: "Homes & Offices Cleaned",
      },
    ].map((value) =>
      defineField({
        name: value.name,
        title: value.title,
        type: "object",
        validation: (Rule) => Rule.required(),
        fields: [
          defineField({
            name: "value",
            title: "Statistic Value",
            type: "number",
            validation: (Rule) =>
              value.name === "commitmentToQuality"
                ? Rule.required().integer().min(0).max(100)
                : Rule.required().integer().min(0),
          }),
          defineField({
            name: "title",
            title: "Statistic Title",
            type: "string",
            validation: (Rule) => Rule.required().max(35),
          }),
          defineField({
            name: "description",
            title: "Statistic Description",
            type: "string",
            validation: (Rule) => Rule.required().max(65),
          }),
        ],
      })
    ),
  ],
})