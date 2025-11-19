import type { SiteSettings } from '@/lib/types'
import { PortableText } from '@/components/portable-text'

export function AboutSection({ settings }: { settings: SiteSettings }) {
  if (!settings.aboutContent || settings.aboutContent.length === 0) {
    return null
  }

  return (
    <section className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-3xl">
          {settings.aboutHeading && (
            <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
              {settings.aboutHeading}
            </h2>
          )}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <PortableText value={settings.aboutContent} />
          </div>
        </div>
      </div>
    </section>
  )
}

