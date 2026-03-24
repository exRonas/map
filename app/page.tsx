"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Users, Map } from "lucide-react"
import { Button } from "@/components/ui/button"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PavlodarSvgMap } from "@/components/map/pavlodar-svg-map"
import { AuthorCard } from "@/components/cards/author-card"
import type { DbAuthor } from "@/lib/database"

function HomePage() {
  const { t } = useI18n()
  const [featuredAuthors, setFeaturedAuthors] = useState<DbAuthor[]>([])

  useEffect(() => {
    fetch("/api/authors")
      .then((r) => r.json())
      .then((data: DbAuthor[]) => {
        setFeaturedAuthors(data.filter((a) => a.status === "published").slice(0, 3))
      })
      .catch(() => {})
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-4 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              {t("hero.title")}
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
              {t("hero.description")}
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="h-12 gap-2 px-8">
                <a href="#map-section">
                  <Map className="h-4 w-4" />
                  {t("hero.exploreMap")}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 gap-2 px-8"
              >
                <Link href="/authors">
                  <Users className="h-4 w-4" />
                  {t("hero.browseCatalog")}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* SVG Map Section */}
        <section id="map-section" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  {t("map.title")}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("nav.aboutRegion")}
                </p>
              </div>
              <Button asChild variant="ghost" size="sm" className="gap-1.5">
                <Link href="/geo-index">
                  {t("nav.geoIndex")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-sm">
              <PavlodarSvgMap />
            </div>
          </div>
        </section>

        {/* Featured Authors */}
        <section className="border-t border-border bg-muted/20 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                {t("recent.title")}
              </h2>
              <Button asChild variant="ghost" className="gap-2">
                <Link href="/authors">
                  {t("recent.viewAll")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredAuthors.map((author) => (
                <AuthorCard key={author.id} author={author as any} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default function Page() {
  return (
    <I18nProvider>
      <HomePage />
    </I18nProvider>
  )
}
