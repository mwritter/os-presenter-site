import {client} from '@/lib/sanity.client'
import {pageQuery} from '@/lib/sanity.queries'
import type {Page} from '@/lib/types'
import {SectionRenderer} from '@/components/sections/section-renderer'

async function getPage(slug: string): Promise<Page | null> {
  return client.fetch(pageQuery, {slug})
}

export default async function HomePage() {
  const page = await getPage('/')

  if (!page) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">Welcome!</h1>
          <p className="mb-8 text-lg text-muted-foreground">
            No content yet. Visit the{' '}
            <a href="/studio" className="text-primary underline">
              Sanity Studio
            </a>{' '}
            to create your first page.
          </p>
          <p className="text-sm text-muted-foreground">
            Create a page with slug "/" to display content here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <main>
      {page.sections.map((section) => (
        <SectionRenderer key={section._key} section={section} />
      ))}
    </main>
  )
}

export const revalidate = 60 // Revalidate every 60 seconds
