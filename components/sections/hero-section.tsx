"use client";

import type { HeroSection as HeroSectionType } from "@/lib/types";
import { urlFor } from "@/lib/sanity.image";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "../ui/card";
import { useRef } from "react";

export function HeroSection({ section }: { section: HeroSectionType }) {
  const boundingRef = useRef<DOMRect>(null);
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
          <div className="group perspective-midrange">
            <Card
              className="relative hover:rotate-x-(--x-rotation) hover:rotate-y-(--y-rotation) hover:scale-[1.05] transition-transform ease-out duration-500"
              onMouseEnter={(e) => {
                boundingRef.current = e.currentTarget.getBoundingClientRect();
              }}
              onMouseMove={(e) => {
                if (boundingRef.current) {
                  const x = e.clientX - boundingRef.current.left;
                  const y = e.clientY - boundingRef.current.top;
                  const xPercentage = x / boundingRef.current.width;
                  const yPercentage = y / boundingRef.current.height;
                  const xRotation = (0.5 - yPercentage) * 10;
                  const yRotation = (0.5 - xPercentage) * 10;
                  e.currentTarget.style.setProperty(
                    "--x-rotation",
                    `${xRotation}deg`
                  );
                  e.currentTarget.style.setProperty(
                    "--y-rotation",
                    `${yRotation}deg`
                  );
                  e.currentTarget.style.setProperty(
                    "--x",
                    `${xPercentage * 100}%`
                  );
                  e.currentTarget.style.setProperty(
                    "--y",
                    `${yPercentage * 100}%`
                  );
                }
              }}
              onMouseLeave={() => {
                boundingRef.current = null;
              }}
            >
              <CardContent className="relative aspect-video overflow-hidden">
                <Image
                  src={urlFor(section.image.asset).width(800).url()}
                  alt={section.image.alt || section.heading}
                  fill
                  className="object-cover"
                  priority
                />
              </CardContent>
              <div
                className="absolute inset-0 pointer-events-none rounded-lg
              group-hover:bg-[radial-gradient(at_var(--x)_var(--y),rgba(255,255,255,0.02)_10%,transparent_60%)]"
              />
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
