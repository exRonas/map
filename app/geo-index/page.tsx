"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { MapPin, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { regions } from "@/lib/mock-data"
import type { DbAuthor, DbPlace } from "@/lib/database"

function GeoIndexPage() {
  const { language, t } = useI18n()
  const districts = regions.filter((r) => r.type === "district")
  const cities = regions.filter((r) => r.type === "city")

  const [authors, setAuthors] = useState<DbAuthor[]>([])
  const [places, setPlaces] = useState<DbPlace[]>([])

  useEffect(() => {
    Promise.all([
      fetch("/api/authors").then(r => r.json()),
      fetch("/api/places").then(r => r.json())
    ]).then(([authorsData, placesData]) => {
      setAuthors(authorsData.filter((a: DbAuthor) => a.status === "published"))
      setPlaces(placesData.filter((p: DbPlace) => p.status === "published"))
    }).catch(() => {})
  }, [])

  const getAuthorsCount = (regionId: string) => authors.filter(a => a.region_id === regionId).length
  const getPlacesCount = (regionId: string) => places.filter(p => p.region_id === regionId).length

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("nav.geoIndex")}
            </h1>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Cities */}
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">
              {t("regions.cities")}
            </h2>
            <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map((city) => {
                const authorsCount = getAuthorsCount(city.id)
                const placesCount = getPlacesCount(city.id)
                return (
                  <Link key={city.id} href={`/region/${city.slug}`}>
                    <Card className="group cursor-pointer transition-shadow hover:shadow-md py-0">
                      <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {city.name[language]}
                          </h3>
                          <div className="mt-1 flex gap-2">
                            {authorsCount > 0 && (
                              <Badge variant="secondary" className="text-xs">{authorsCount} {t("stats.authors").toLowerCase()}</Badge>
                            )}
                            {placesCount > 0 && (
                              <Badge variant="outline" className="text-xs">{placesCount} {t("stats.places").toLowerCase()}</Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>

            {/* Districts */}
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">
              {t("regions.title")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {districts.map((district) => {
                const authorsCount = getAuthorsCount(district.id)
                const placesCount = getPlacesCount(district.id)
                return (
                  <Link key={district.id} href={`/region/${district.slug}`}>
                    <Card className="group cursor-pointer transition-shadow hover:shadow-md py-0">
                      <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {district.name[language]}
                          </h3>
                          <div className="mt-1 flex gap-2">
                            {authorsCount > 0 && (
                              <Badge variant="secondary" className="text-xs">{authorsCount} {t("stats.authors").toLowerCase()}</Badge>
                            )}
                            {placesCount > 0 && (
                              <Badge variant="outline" className="text-xs">{placesCount} {t("stats.places").toLowerCase()}</Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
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
      <GeoIndexPage />
    </I18nProvider>
  )
}
