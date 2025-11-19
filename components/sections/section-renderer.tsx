import type {PageSection} from '@/lib/types'
import {HeroSection} from './hero-section'
import {FeaturesSection} from './features-section'
import {DownloadSection} from './download-section'
import {ContentBlock} from './content-block'

export function SectionRenderer({section}: {section: PageSection}) {
  switch (section._type) {
    case 'heroSection':
      return <HeroSection section={section} />
    case 'featuresSection':
      return <FeaturesSection section={section} />
    case 'downloadSection':
      return <DownloadSection section={section} />
    case 'contentBlock':
      return <ContentBlock section={section} />
    default:
      return null
  }
}

