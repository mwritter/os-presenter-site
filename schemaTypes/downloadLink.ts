import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'downloadLink',
  title: 'Download Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Display label (e.g., "macOS", "Windows", "Linux")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'operatingSystem',
      title: 'Operating System',
      type: 'string',
      options: {
        list: [
          {title: 'macOS', value: 'macos'},
          {title: 'Windows', value: 'windows'},
          {title: 'Linux', value: 'linux'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Download URL',
      type: 'url',
      description: 'Link to GitHub release or download',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'version',
      title: 'Version',
      type: 'string',
      description: 'Version number (e.g., "1.0.0")',
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'image',
      description: 'Icon image for the operating system',
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'version',
      operatingSystem: 'operatingSystem',
    },
    prepare({title, subtitle, operatingSystem}) {
      return {
        title: title || 'Download Link',
        subtitle: `${operatingSystem}${subtitle ? ` - ${subtitle}` : ''}`,
      }
    },
  },
})

