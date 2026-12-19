import { defineField, defineType } from 'sanity';

export const lookbookBanner = defineType({
  name: 'lookbookBanner',
  title: 'Lookbook Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Banner Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Banner Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'targetCategory',
      title: 'Linked Category',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'active',
      title: 'Show Banner',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      active: 'active',
      media: 'image',
    },
    prepare({ title, active, media }) {
      return {
        title,
        subtitle: active === false ? 'Hidden' : 'Active',
        media,
      };
    },
  },
});