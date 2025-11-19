import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'downloadSection',
  title: 'Download Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Download',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'downloads',
      title: 'Download Links',
      type: 'array',
      of: [{type: 'downloadLink'}],
      description: 'Leave empty to show "Coming Soon" message',
    }),
    defineField({
      name: 'githubReleaseUrl',
      title: 'GitHub Releases URL',
      type: 'url',
      description: 'Link to all releases on GitHub',
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      downloads: 'downloads',
    },
    prepare({title, downloads}) {
      return {
        title: title || 'Download Section',
        subtitle: `${downloads?.length || 0} download options`,
      }
    },
  },
})

