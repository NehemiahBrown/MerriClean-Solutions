import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'headingTextOne',
      title: 'Hero Heading One',
      description: 'The first line of the main headline.',
      type: 'string',
      validation: (Rule) => Rule.required().max(35),
    }),
    defineField({
      name: 'headingTextTwo',
      title: 'Hero Heading Two',
      description: 'The second line of the main headline.',
      type: 'string',
      validation: (Rule) => Rule.required().max(35),
    }),
    defineField({
      name: 'subheading',
      title: 'Hero Subheading',
      description: 'A brief introduction to your cleaning services.',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: 'buttonText',
      title: 'Hero Button Text',
      description: 'The text displayed on the main call-to-action button.',
      type: 'string',
      validation: (Rule) => Rule.required().max(25),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      description: 'The main photograph displayed at the top of the website.',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
})