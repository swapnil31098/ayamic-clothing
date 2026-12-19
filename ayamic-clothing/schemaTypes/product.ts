import { defineArrayMember, defineField, defineType } from 'sanity';

export const product = defineType({
  name: 'product',
  title: 'Outfit / Product',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Outfit Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sku',
      title: 'Outfit Code / SKU',
      type: 'string',
      description: 'Short code used in WhatsApp inquiries (e.g., AYM-101).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Outfit Photos',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'price',
      title: 'Price (INR)',
      type: 'number',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'fabric',
      title: 'Fabric / Material',
      type: 'string',
      description: 'Example: Pure Mulmul Cotton, Chinon Silk, Organza, Georgette',
    }),
    defineField({
      name: 'occasion',
      title: 'Occasion Tag',
      type: 'string',
      options: {
        list: [
          { title: 'Everyday / Office', value: 'everyday' },
          { title: 'Festive', value: 'festive' },
          { title: 'Wedding / Party', value: 'wedding' },
          { title: 'Casual / Lounge', value: 'casual' },
        ],
      },
    }),
    defineField({
      name: 'availableSizes',
      title: 'Available Sizes',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: {
        list: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'],
      },
    }),
    defineField({
      name: 'badge',
      title: 'Highlight Badge',
      type: 'string',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'New Arrival', value: 'new' },
          { title: 'Bestseller', value: 'bestseller' },
          { title: 'Limited Stock', value: 'limited' },
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'isNewArrival',
      title: 'Feature in New Arrivals',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'notes',
      title: 'Styling & Care Notes',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      sku: 'sku',
      price: 'price',
      inStock: 'inStock',
      media: 'images.0',
    },
    prepare({ title, sku, price, inStock, media }) {
      const priceLabel = typeof price === 'number' ? `₹${price.toLocaleString('en-IN')}` : 'Price on request';
      const stockLabel = inStock === false ? 'Out of Stock' : 'In Stock';
      return {
        title,
        subtitle: `${sku ?? 'NO-SKU'} • ${priceLabel} • ${stockLabel}`,
        media,
      };
    },
  },
});