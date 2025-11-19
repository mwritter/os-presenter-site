import type {PortableTextBlock} from '@portabletext/react'
import type {SanityImageSource} from '@sanity/image-url/lib/types/types'

export interface SanityImage {
  asset: {
    _ref: string
    _type: string
  }
  alt?: string
  caption?: string
}

export interface DownloadLink {
  label: string
  operatingSystem: 'macos' | 'windows' | 'linux' | 'other'
  url: string
  version?: string
  icon?: SanityImage
}

export interface CTAButton {
  label: string
  url: string
  variant: 'primary' | 'secondary' | 'outline'
}

export interface HeroSection {
  _type: 'heroSection'
  _key: string
  heading: string
  subheading?: string
  description?: string
  image?: SanityImage
  ctaButtons?: CTAButton[]
}

export interface Feature {
  title: string
  description?: string
  icon?: string
  image?: SanityImage
}

export interface FeaturesSection {
  _type: 'featuresSection'
  _key: string
  heading: string
  description?: string
  features: Feature[]
}

export interface DownloadSection {
  _type: 'downloadSection'
  _key: string
  heading: string
  description?: string
  downloads: DownloadLink[]
  githubReleaseUrl?: string
}

export interface ContentBlock {
  _type: 'contentBlock'
  _key: string
  heading?: string
  content: PortableTextBlock[]
}

export type PageSection = HeroSection | FeaturesSection | DownloadSection | ContentBlock

export interface SEO {
  metaTitle?: string
  metaDescription?: string
  ogImage?: SanityImage
}

export interface Page {
  _id: string
  title: string
  slug: {
    current: string
  }
  seo?: SEO
  sections: PageSection[]
}

export interface SiteSettings {
  title: string
  description?: string
  githubUrl?: string
  socialLinks?: Array<{
    platform: string
    url: string
  }>
  logo?: SanityImageSource
  aboutHeading?: string
  aboutContent?: PortableTextBlock[]
}

