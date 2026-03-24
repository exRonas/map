"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AuthorCard } from "@/components/cards/author-card"
import { PlaceCard } from "@/components/cards/place-card"
import { getRegionBySlug } from "@/lib/mock-data"
import type { DbAuthor, DbPlace } from "@/lib/database"

function RegionPage({ slug }: { slug: string }) {
  const { language, t } = useI18n()
  const region = getRegionBySlug(slug)
  
  const [regionAuthors, setRegionAuthors] = useState<DbAuthor[]>([])
  const [regionPlaces, setRegionPlaces] = useState<DbPlace[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!region) return
    Promise.all([
      fetch("/api/authors").then(r => r.json()),
      fetch("/api/places").then(r => r.json())
    ]).then(([authorsData, placesData]) => {
      setRegionAuthors(authorsData.filter((a: DbAuthor) => a.region_id === region.id && a.status === "published"))
      setRegionPlaces(placesData.filter((p: DbPlace) => p.region_id === region.id && p.status === "published"))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [region])

  if (!region) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">{t("search.noResults")}</p>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-4 gap-2">
              <Link href="/geo-index">
                <ArrowLeft className="h-4 w-4" />
                {t("nav.geoIndex")}
              </Link>
            </Button>
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {region.name[language]}
            </h1>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">Загрузка...</p>
              </div>
            ) : (
              <>
                {regionAuthors.length > 0 && (
                  <div className="mb-8">
                    <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">
                      {t("nav.authors")}
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {regionAuthors.map((a) => (
                        <AuthorCard key={a.id} author={a as any} />
                      ))}
                    </div>
                  </div>
                )}

                {regionPlaces.length > 0 && (
                  <div>
                    <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">
                      {t("nav.places")}
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {regionPlaces.map((p) => (
                        <PlaceCard key={p.id} place={p as any} />
                      ))}
                    </div>
                  </div>
                )}

                {regionAuthors.length === 0 && regionPlaces.length === 0 && (
                  <div className="py-16 text-center">
                    <MapPin className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">{t("search.noResults")}</p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  return (
    <I18nProvider>
      <RegionPage slug={slug} />
    </I18nProvider>
  )
}
