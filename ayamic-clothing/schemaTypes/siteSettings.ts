import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Store Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'storeName',
      title: 'Store Name',
      type: 'string',
      initialValue: 'AYAMIK',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'Contemporary & Festive Women’s Wear',
    }),
    defineField({
      name: 'announcementText',
      title: 'Top Announcement Bar',
      type: 'string',
      description: 'Short promo or store update shown at the very top of the site.',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubheadline',
      title: 'Hero Subheadline',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Banner Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSlides',
      title: 'Hero Slideshow Images (Optional)',
      type: 'array',
      description: 'Add extra banner photos to auto-rotate in the hero section alongside the main Hero Banner Image.',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: 'heroCtaLabel',
      title: 'Hero Button Label',
      type: 'string',
      initialValue: 'Explore Collection',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number (with country code, no +)',
      type: 'string',
      initialValue: '919429300003',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Store Address',
      type: 'text',
      rows: 2,
      initialValue: 'Gaurav Path, Gandhi Nagar, Kalal Darwaja, Godhra',
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening Hours Label',
      type: 'string',
      initialValue: 'Open Daily • 9:30 AM – 9:30 PM',
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Google Maps Link',
      type: 'url',
      initialValue: 'https://maps.app.goo.gl/cy1XVCk8KAxm2gvWA',
    }),
    defineField({
      name: 'showPricesByDefault',
      title: 'Show Prices on Catalog Cards',
      type: 'boolean',
      description: 'Turn off if you prefer "Price on WhatsApp" across outfits.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'storeName',
      subtitle: 'address',
      media: 'heroImage',
    },
  },
});