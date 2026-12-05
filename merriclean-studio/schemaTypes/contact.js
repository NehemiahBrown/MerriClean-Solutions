import { defineField, defineType } from "sanity"

export default defineType({
  name: "contact",
  title: "Contact Section",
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
      title: "Section Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: "buttonText",
      title: "Form Button Text",
      type: "string",
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: "privacyMessage",
      title: "Privacy Message",
      type: "string",
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: "directChannelsLabel",
      title: "Contact Card Label",
      type: "string",
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: "directChannelsHeading",
      title: "Contact Card Heading",
      type: "string",
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: "phoneNumber",
      title: "Business Phone Number",
      type: "string",
      description: "Enter your business phone number.",
      validation: (Rule) => Rule.required().max(25),
    }),
    defineField({
      name: "email",
      title: "Business Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "facebookName",
      title: "Facebook Display Name",
      type: "string",
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook Page URL",
      type: "url",
      validation: (Rule) =>
        Rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "responseTime",
      title: "Average Response Time",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required().max(150),
    }),
    defineField({
      name: "businessHours",
      title: "Business Hours",
      type: "string",
      validation: (Rule) => Rule.required().max(100),
    }),
  ],
})