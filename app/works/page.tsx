"use client"

import { useState, useMemo, useEffect } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WorkCard } from "@/components/cards/work-card"
import type { DbWork } from "@/lib/database"

function WorksPage() {
  const { language, t } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [works, setWorks] = useState<DbWork[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/works")
      .then((r) => r.json())
      .then((data: DbWork[]) => {
        setWorks(data.filter((w) => w.status === "published"))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filteredWorks = useMemo(() => {
    return works.filter((w) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          w.title_ru.toLowerCase().includes(q) ||
          w.title_kz.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [works, searchQuery])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("works.title")}
            </h1>
            <p className="text-lg text-muted-foreground">{t("works.subtitle")}</p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <div className="relative max-w-lg">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("search.placeholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">Загрузка...</p>
              </div>
            ) : filteredWorks.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredWorks.map((work) => (
                  <WorkCard key={work.id} work={work} />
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
      <WorksPage />
    </I18nProvider>
  )
}
