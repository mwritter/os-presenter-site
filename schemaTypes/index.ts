// Document types
import page from './page'
import siteSettings from './siteSettings'

// Object types
import downloadLink from './downloadLink'

// Section types
import heroSection from './sections/heroSection'
import downloadSection from './sections/downloadSection'
import contentBlock from './sections/contentBlock'
import featuresSection from './sections/featuresSection'

export const schemaTypes = [
  // Documents
  page,
  siteSettings,

  // Objects
  downloadLink,

  // Sections
  heroSection,
  downloadSection,
  contentBlock,
  featuresSection,
]
