import type { DownloadSection as DownloadSectionType } from "@/lib/types";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { urlFor } from "@/lib/sanity.image";

export function DownloadSection({ section }: { section: DownloadSectionType }) {
  const hasDownloads = section.downloads && section.downloads.length > 0;

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {section.heading}
        </h2>
        {section.description && (
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {section.description}
          </p>
        )}
      </div>
      <div className="mx-auto max-w-4xl">
        {!hasDownloads ? (
          <Card className="border-2 mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle className="text-center text-2xl">
                Be on the lookout for our first Alpha release!
              </CardTitle>
              <CardDescription className="text-center text-lg">
                We&apos;re working hard on our first Alpha release. Check back
                soon for downloads!
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              {section.githubReleaseUrl && (
                <Button asChild variant="outline" size="lg">
                  <Link
                    href={section.githubReleaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project on GitHub
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {section.downloads.map((download, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary transition-colors"
                >
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-center w-full">
                      {download.icon?.asset ? (
                        <Image
                          src={urlFor(download.icon).width(64).height(64).url()}
                          alt={
                            download.icon.alt ||
                            `${download.operatingSystem} icon`
                          }
                          width={64}
                          height={64}
                          className="object-contain"
                        />
                      ) : (
                        <span className="text-5xl">💻</span>
                      )}
                    </div>
                    <CardTitle className="text-center">
                      {download.label}
                    </CardTitle>
                    {download.version && (
                      <CardDescription className="text-base text-center">
                        Version {download.version}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full" size="lg">
                      <Link
                        href={download.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            {section.githubReleaseUrl && (
              <div className="mt-8 text-center">
                <Button asChild variant="outline" size="lg">
                  <Link
                    href={section.githubReleaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View All Releases on GitHub
                  </Link>
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
