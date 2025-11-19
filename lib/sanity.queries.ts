import {groq} from 'next-sanity'

// Query to fetch a page by slug
export const pageQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    seo,
    sections[] {
      _type,
      _key,
      _type == "heroSection" => {
        heading,
        subheading,
        description,
        image {
          asset->,
          alt
        },
        ctaButtons[] {
          label,
          url,
          variant
        }
      },
      _type == "featuresSection" => {
        heading,
        description,
        features[] {
          title,
          description,
          icon,
          image {
            asset->,
            alt
          }
        }
      },
      _type == "downloadSection" => {
        heading,
        description,
        downloads[] {
          label,
          operatingSystem,
          url,
          version,
          icon {
            asset->,
            alt
          }
        },
        githubReleaseUrl
      },
      _type == "contentBlock" => {
        heading,
        content[] {
          ...,
          _type == "image" => {
            asset->,
            alt,
            caption
          }
        }
      }
    }
  }
`

// Query to fetch site settings
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    githubUrl,
    socialLinks[] {
      platform,
      url
    },
    logo {
      asset->
    },
    aboutHeading,
    aboutContent[] {
      ...,
      _type == "block" => {
        ...,
        markDefs[] {
          ...,
          _type == "link" => {
            _key,
            _type,
            href
          }
        }
      }
    }
  }
`

// Query to fetch all page slugs (for static generation)
export const pageSlugsQuery = groq`
  *[_type == "page" && defined(slug.current)][].slug.current
`

