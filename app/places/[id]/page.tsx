"use client"

import { useState, useEffect, use, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Landmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AuthorCard } from "@/components/cards/author-card"
import { getRegionById } from "@/lib/mock-data"
import type { DbPlace, DbAuthor } from "@/lib/database"

function PlaceDetailPage({ id }: { id: string }) {
  const { language, t } = useI18n()
  const [data, setData] = useState<{ place: DbPlace; authors: DbAuthor[] } | null>(null)
  const [loading, setLoading] = useState(true)
  const visitLogged = useRef(false)

  useEffect(() => {
    fetch(`/api/places/${id}`)
      .then((r) => r.json())
      .then((res) => {
        if (!res.error) {
          setData({ place: res.place || res, authors: res.authors || [] })
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (visitLogged.current) return
    const key = `visited_place_${id}`
    if (!sessionStorage.getItem(key)) {
      visitLogged.current = true
      fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page_type: "place", entity_id: id }),
      }).then(() => {
        sessionStorage.setItem(key, "true")
      }).catch(() => {})
    }
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Загрузка...</p>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (!data) {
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

  const { place, authors: relatedAuthors } = data
  const region = place.region_id ? getRegionById(place.region_id) : null
  const placeTypeKey = `places.${place.place_type}` as any
  const name = language === "ru" ? place.name_ru : place.name_kz
  const desc = language === "ru" ? place.description_ru : place.description_kz

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-6 gap-2">
            <Link href="/places">
              <ArrowLeft className="h-4 w-4" />
              {t("places.title")}
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-chart-3/10 overflow-hidden">
                  {place.image ? (
                    <img src={place.image} alt={name} className="h-full w-full object-cover" />
                  ) : (
                    <Landmark className="h-7 w-7 text-chart-3" />
                  )}
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-bold text-foreground">
                    {name}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{t(placeTypeKey)}</Badge>
                    {region && (
                      <Badge variant="outline" className="gap-1">
                        <MapPin className="h-3 w-3" />
                        {region.name[language]}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="mb-6" />

              {desc && (
                <div 
                  className="prose-editor text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: desc }}
                />
              )}

              {relatedAuthors.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t("places.relatedAuthors")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {relatedAuthors.map((author) => (
                      <AuthorCard key={author.id} author={author as any} compact />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-2">
                  <h3 className="font-serif font-semibold text-foreground">{t("admin.coordinates")}</h3>
                  <p className="text-sm text-muted-foreground">
                    {place.lat}, {place.lng}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <I18nProvider>
      <PlaceDetailPage id={id} />
    </I18nProvider>
  )
}
