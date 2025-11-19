import type {FeaturesSection as FeaturesSectionType} from '@/lib/types'
import {urlFor} from '@/lib/sanity.image'
import Image from 'next/image'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'

export function FeaturesSection({section}: {section: FeaturesSectionType}) {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {section.heading}
        </h2>
        {section.description && (
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{section.description}</p>
        )}
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {section.features.map((feature, index) => (
          <Card key={index} className="border-2">
            <CardHeader>
              {feature.image?.asset && (
                <div className="mb-4 relative aspect-video overflow-hidden rounded-lg">
                  <Image
                    src={urlFor(feature.image.asset).width(400).url()}
                    alt={feature.image.alt || feature.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardTitle className="flex items-center gap-2">
                {feature.icon && <span className="text-2xl">{feature.icon}</span>}
                {feature.title}
              </CardTitle>
            </CardHeader>
            {feature.description && (
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}

