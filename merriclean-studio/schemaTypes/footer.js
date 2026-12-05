import { defineField, defineType } from "sanity"

export default defineType({
  name: "footer",
  title: "Footer Section",
  type: "document",
  fields: [
    defineField({
      name: "companyName",
      title: "Company Name",
      type: "string",
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: "description",
      title: "Company Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(150),
    }),
    ...[
      { name: "highlightOne", title: "First Company Highlight" },
      { name: "highlightTwo", title: "Second Company Highlight" },
      { name: "highlightThree", title: "Third Company Highlight" },
      { name: "contactHeading", title: "Contact Heading" },
      { name: "operationsHeading", title: "Operations Heading" },
    ].map((value) =>
      defineField({
        name: value.name,
        title: value.title,
        type: "string",
        validation: (Rule) => Rule.required().max(40),
      })
    ),
    defineField({
      name: "serviceRegion",
      title: "Service Region",
      type: "string",
      validation: (Rule) => Rule.required().max(100),
    }),
  ],
})