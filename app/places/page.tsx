"use client"

import React, { useState, useMemo, useEffect } from "react"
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
import { PlaceCard } from "@/components/cards/place-card"
import { regions } from "@/lib/mock-data"
import type { DbPlace } from "@/lib/database"

function PlacesPage() {
  const { language, t } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [places, setPlaces] = useState<DbPlace[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/places")
      .then((r) => r.json())
      .then((data: DbPlace[]) => {
        setPlaces(data.filter((p) => p.status === "published"))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filteredPlaces = useMemo(() => {
    return places.filter((p) => {
      if (selectedRegion !== "all" && p.region_id !== selectedRegion) return false
      if (selectedType !== "all" && p.place_type !== selectedType) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          p.name_ru.toLowerCase().includes(q) ||
          p.name_kz.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [places, searchQuery, selectedRegion, selectedType])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("places.title")}
            </h1>
            <p className="text-lg text-muted-foreground">{t("places.subtitle")}</p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                <SelectTrigger className="w-full sm:w-48">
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
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full sm:w-44">
                  <SelectValue placeholder={t("filter.allTypes")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("filter.allTypes")}</SelectItem>
                  <SelectItem value="monument">{t("places.monument")}</SelectItem>
                  <SelectItem value="museum">{t("places.museum")}</SelectItem>
                  <SelectItem value="house">{t("places.house")}</SelectItem>
                  <SelectItem value="street">{t("places.street")}</SelectItem>
                  <SelectItem value="park">{t("places.park")}</SelectItem>
                  <SelectItem value="other">{t("places.other")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {loading ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">Загрузка...</p>
              </div>
            ) : filteredPlaces.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPlaces.map((place) => (
                  <PlaceCard key={place.id} place={place} />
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
      <PlacesPage />
    </I18nProvider>
  )
}
