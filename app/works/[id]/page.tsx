"use client"

import { useState, useEffect, use, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, BookOpen, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AuthorCard } from "@/components/cards/author-card"
import { PlaceCard } from "@/components/cards/place-card"
import { getRegionById } from "@/lib/mock-data"
import type { DbWork, DbAuthor, DbPlace } from "@/lib/database"

function WorkDetailPage({ id }: { id: string }) {
  const { language, t } = useI18n()
  const [data, setData] = useState<{ work: DbWork; authors: DbAuthor[]; places: DbPlace[] } | null>(null)
  const [loading, setLoading] = useState(true)
  const visitLogged = useRef(false)

  useEffect(() => {
    fetch(`/api/works/${id}`)
      .then((r) => r.json())
      .then((res) => {
        if (!res.error) {
          setData({ work: res.work || res, authors: res.authors || [], places: res.places || [] })
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (visitLogged.current) return
    const key = `visited_work_${id}`
    if (!sessionStorage.getItem(key)) {
      visitLogged.current = true
      fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page_type: "work", entity_id: id }),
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

  const { work, authors: relatedAuthors, places: relatedPlaces } = data
  const region = work.region_id ? getRegionById(work.region_id) : null
  const title = language === "ru" ? work.title_ru : work.title_kz
  const desc = language === "ru" ? work.description_ru : work.description_kz

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-6 gap-2">
            <Link href="/works">
              <ArrowLeft className="h-4 w-4" />
              {t("works.title")}
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
            <div>
              <div className="flex items-start gap-6 mb-6">
                <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-md bg-primary/10 overflow-hidden border border-border">
                  {work.cover_image ? (
                    <img src={work.cover_image} alt={title} className="h-full w-full object-cover" />
                  ) : (
                    <BookOpen className="h-8 w-8 text-primary/50" />
                  )}
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-bold text-foreground">
                    {title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {work.year && (
                      <Badge variant="secondary" className="text-sm">
                        {work.year} год
                      </Badge>
                    )}
                    {region && (
                      <Badge variant="outline" className="gap-1 text-sm">
                        <MapPin className="h-3 w-3" />
                        {region.name[language]}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="mb-6" />

              {desc && (
                <div>
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {t("works.description")}
                  </h2>
                  <div 
                    className="prose-editor text-muted-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: desc }}
                  />
                </div>
              )}

              {relatedAuthors.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t("works.author")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {relatedAuthors.map((author) => (
                      <AuthorCard key={author.id} author={author as any} compact />
                    ))}
                  </div>
                </div>
              )}

              {relatedPlaces.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t("authors.relatedPlaces")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {relatedPlaces.map((place) => (
                      <PlaceCard key={place.id} place={place as any} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-3">
                  {work.year && (
                    <div>
                      <h3 className="font-serif font-semibold text-foreground">{t("works.year")}</h3>
                      <p className="text-sm text-muted-foreground">{work.year}</p>
                    </div>
                  )}
                  {relatedAuthors.length > 0 && (
                    <div>
                      <h3 className="font-serif font-semibold text-foreground">{t("works.author")}</h3>
                      <div className="mt-1 space-y-1">
                        {relatedAuthors.map(a => (
                          <Link key={a.id} href={`/authors/${a.id}`} className="flex items-center gap-2 text-sm text-primary hover:underline">
                            <User className="h-3 w-3" />
                            {language === "ru" ? a.name_ru : a.name_kz}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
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
      <WorkDetailPage id={id} />
    </I18nProvider>
  )
}
