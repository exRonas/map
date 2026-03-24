"use client"

import React, { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AuthorCard } from "@/components/cards/author-card"
import { regions } from "@/lib/mock-data"
import type { DbAuthor } from "@/lib/database"

function AuthorsPage() {
  const { language, t } = useI18n()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [authors, setAuthors] = useState<DbAuthor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/authors")
      .then((r) => r.json())
      .then((data: DbAuthor[]) => {
        setAuthors(data.filter((a) => a.status === "published"))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    const regionParam = searchParams.get("region")
    if (regionParam) {
      setSelectedRegion(regionParam)
    }
  }, [searchParams])

  const filteredAuthors = useMemo(() => {
    return authors.filter((a) => {
      if (selectedRegion !== "all" && a.region_id !== selectedRegion) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          a.name_ru.toLowerCase().includes(q) ||
          a.name_kz.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [authors, searchQuery, selectedRegion])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("authors.title")}
            </h1>
            <p className="text-lg text-muted-foreground">{t("authors.subtitle")}</p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filters */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("search.placeholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-full sm:w-56">
                  <SelectValue placeholder={t("filter.allRegions")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("filter.allRegions")}</SelectItem>
                  {regions.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.name[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Results */}
            {loading ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">Загрузка...</p>
              </div>
            ) : filteredAuthors.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAuthors.map((author) => (
                  <AuthorCard key={author.id} author={author as any} />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">{t("search.noResults")}</p>
              </div>
            )}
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
      <React.Suspense fallback={<div>Loading...</div>}>
        <AuthorsPage />
      </React.Suspense>
    </I18nProvider>
  )
}
