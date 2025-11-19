import type {ContentBlock as ContentBlockType} from '@/lib/types'
import {PortableText} from '@/components/portable-text'

export function ContentBlock({section}: {section: ContentBlockType}) {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
        {section.heading && (
          <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{section.heading}</h2>
        )}
        <PortableText value={section.content} />
      </div>
    </section>
  )
}

