import { defineType, defineField, defineArrayMember } from 'sanity'

export default defineType({
  name: 'services',
  title: 'Services Section',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Section Label',
      type: 'string',
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      validation: (Rule) => Rule.required().max(65),
    }),
    defineField({
      name: 'subheading',
      title: 'Section Subheading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: 'serviceCards',
      title: 'Service Cards',
      type: 'array',
      validation: (Rule) => Rule.required().length(4),
      options: {
        sortable: false,
        // disableActions: ['add', 'remove', 'duplicate', 'addBefore', 'addAfter'],
      },
      of: [
        defineArrayMember({
          name: 'serviceCard',
          title: 'Service Card',
          type: 'object',
          fields: [
            defineField({
              name: 'serviceName',
              title: 'Service Name',
              type: 'string',
              validation: (Rule) => Rule.required().max(35),
            }),
            defineField({
              name: 'price',
              title: 'Starting Price',
              description: 'Enter the price without a dollar sign.',
              type: 'number',
              validation: (Rule) => Rule.required().min(0),
            }),
            defineField({
              name: 'description',
              title: 'Service Description',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required().max(200),
            }),
            defineField({
              name: 'features',
              title: 'Included Services',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'string',
                  validation: (Rule) => Rule.required().max(60),
                }),
              ],
              validation: (Rule) => Rule.required().length(4),
            }),
            defineField({
              name: 'buttonText',
              title: 'Booking Button Text',
              type: 'string',
              validation: (Rule) => Rule.required().max(25),
            }),
          ],
          preview: {
            select: {
              title: 'serviceName',
              price: 'price',
            },
            prepare({ title, price }) {
              return {
                title,
                subtitle: `Starting at $${price ?? 0}`,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'disclaimer',
      title: 'Pricing Disclaimer',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
  ],
})