import type { HeroSection as HeroSectionType } from "@/lib/types";
import { urlFor } from "@/lib/sanity.image";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection({ section }: { section: HeroSectionType }) {
  return (
    <section className="container mx-auto px-4 py-20 md:py-32">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {section.heading}
          </h1>
          {section.subheading && (
            <p className="text-xl text-muted-foreground md:text-2xl">
              {section.subheading}
            </p>
          )}
          {section.description && (
            <p className="text-lg text-muted-foreground leading-relaxed">
              {section.description}
            </p>
          )}
          {section.ctaButtons && section.ctaButtons.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {section.ctaButtons.map((button, index) => (
                <Button
                  key={index}
                  asChild
                  variant={
                    button.variant === "primary" ? "default" : button.variant
                  }
                  size="lg"
                >
                  <Link href={button.url}>{button.label}</Link>
                </Button>
              ))}
            </div>
          )}
        </div>
        {section.image?.asset && (
          <div className="relative aspect-video overflow-hidden rounded-xl border backdrop-blur-2xl bg-muted/25">
            <Image
              src={urlFor(section.image.asset).width(800).url()}
              alt={section.image.alt || section.heading}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
