"use client"

import { useState, useEffect, use, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Calendar, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WorkCard } from "@/components/cards/work-card"
import { PlaceCard } from "@/components/cards/place-card"
import { getRegionById } from "@/lib/mock-data"
import type { DbAuthor, DbWork, DbPlace } from "@/lib/database"

function AuthorDetailPage({ id }: { id: string }) {
  const { language, t } = useI18n()
  const [data, setData] = useState<{ author: DbAuthor; works: DbWork[]; places: DbPlace[] } | null>(null)
  const [loading, setLoading] = useState(true)
  const visitLogged = useRef(false)

  useEffect(() => {
    fetch(`/api/authors/${id}`)
      .then((r) => r.json())
      .then((res) => {
        if (!res.error) {
          setData({ author: res, works: res.works || [], places: res.places || [] })
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (visitLogged.current) return
    const key = `visited_author_${id}`
    if (!sessionStorage.getItem(key)) {
      visitLogged.current = true
      fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page_type: "author", entity_id: id }),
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

  const { author, works: authorWorks, places: authorPlaces } = data
  const region = author.region_id ? getRegionById(author.region_id) : null
  const name = language === "ru" ? author.name_ru : author.name_kz
  const bio = language === "ru" ? author.bio_ru : author.bio_kz

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-6 gap-2">
            <Link href="/authors">
              <ArrowLeft className="h-4 w-4" />
              {t("authors.allAuthors")}
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
            {/* Main content */}
            <div>
              <div className="flex items-start gap-6 mb-6">
                {author.photo ? (
                  <img src={author.photo} alt={name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-serif text-3xl font-bold text-primary">
                    {name.charAt(0)}
                  </div>
                )}
                <div>
                  <h1 className="font-serif text-3xl font-bold text-foreground">
                    {name}
                  </h1>
                  {author.birth_year && (
                    <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">
                        {author.birth_year}
                        {author.death_year ? ` – ${author.death_year}` : ""}
                      </span>
                    </div>
                  )}
                  {region && (
                    <div className="mt-1 flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{region.name[language]}</span>
                    </div>
                  )}
                </div>
              </div>

              <Separator className="mb-6" />

              {bio && (
                <div>
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {t("authors.biography")}
                  </h2>
                  <div 
                    className="prose-editor text-muted-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: bio }}
                  />
                </div>
              )}

              {authorWorks.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t("authors.works")}
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-muted-foreground">
                    {authorWorks.map((work) => (
                      <li key={work.id}>
                        <Link href={`/works/${work.id}`} className="text-primary hover:underline">
                          {language === "ru" ? work.title_ru : work.title_kz}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {authorPlaces.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t("authors.relatedPlaces")}
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-muted-foreground">
                    {authorPlaces.map((place) => (
                      <li key={place.id}>
                        <Link href={`/places/${place.id}`} className="text-primary hover:underline">
                          {language === "ru" ? place.name_ru : place.name_kz}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-serif font-semibold text-foreground">{t("authors.region")}</h3>
                  {region && (
                    <Badge variant="secondary" className="gap-1">
                      <MapPin className="h-3 w-3" />
                      {region.name[language]}
                    </Badge>
                  )}
                  {authorWorks.length > 0 && (
                    <>
                      <h3 className="font-serif font-semibold text-foreground pt-2">{t("authors.works")}</h3>
                      <div className="space-y-1">
                        {authorWorks.map((w) => (
                          <Link key={w.id} href={`/works/${w.id}`} className="flex items-center gap-2 text-sm text-primary hover:underline">
                            <BookOpen className="h-3 w-3" />
                            {language === "ru" ? w.title_ru : w.title_kz}
                          </Link>
                        ))}
                      </div>
                    </>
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
      <AuthorDetailPage id={id} />
    </I18nProvider>
  )
}
