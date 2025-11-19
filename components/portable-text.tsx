import {PortableText as PortableTextComponent} from '@portabletext/react'
import type {PortableTextBlock} from '@portabletext/react'
import {urlFor} from '@/lib/sanity.image'
import type {SanityImage} from '@/lib/types'
import Image from 'next/image'

const components = {
  types: {
    image: ({value}: {value: SanityImage}) => {
      if (!value?.asset) {
        return null
      }
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value.asset).width(800).url()}
            alt={value.alt || 'Image'}
            width={800}
            height={600}
            className="rounded-lg"
          />
          {value.caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  block: {
    h2: ({children}: {children?: React.ReactNode}) => (
      <h2 className="mb-4 mt-8 text-3xl font-bold tracking-tight">{children}</h2>
    ),
    h3: ({children}: {children?: React.ReactNode}) => (
      <h3 className="mb-3 mt-6 text-2xl font-semibold tracking-tight">{children}</h3>
    ),
    h4: ({children}: {children?: React.ReactNode}) => (
      <h4 className="mb-2 mt-4 text-xl font-semibold tracking-tight">{children}</h4>
    ),
    blockquote: ({children}: {children?: React.ReactNode}) => (
      <blockquote className="my-6 border-l-4 border-primary pl-4 italic">{children}</blockquote>
    ),
    normal: ({children}: {children?: React.ReactNode}) => (
      <p className="mb-4 leading-7">{children}</p>
    ),
  },
  marks: {
    link: ({children, value}: {children?: React.ReactNode; value?: {href?: string}}) => {
      const href = value?.href || '#'
      return (
        <a
          href={href}
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    },
    strong: ({children}: {children?: React.ReactNode}) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({children}: {children?: React.ReactNode}) => <em className="italic">{children}</em>,
    code: ({children}: {children?: React.ReactNode}) => (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>
    ),
  },
}

export function PortableText({value}: {value: PortableTextBlock[]}) {
  return <PortableTextComponent value={value} components={components} />
}

