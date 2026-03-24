"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/components/i18n-provider"
import { regions } from "@/lib/mock-data"
import type { MarkerType } from "@/lib/types"

interface MapFiltersProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  filterType: MarkerType | "all"
  onFilterTypeChange: (type: MarkerType | "all") => void
  filterRegion: string
  onFilterRegionChange: (region: string) => void
  onReset: () => void
}

export function MapFilters({
  searchQuery,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  filterRegion,
  onFilterRegionChange,
  onReset,
}: MapFiltersProps) {
  const { language, t } = useI18n()

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder={t("search.placeholder")}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Type filter */}
      <div className="flex gap-2">
        <Select value={filterType} onValueChange={(v) => onFilterTypeChange(v as MarkerType | "all")}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder={t("filter.byType")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("filter.allTypes")}</SelectItem>
            <SelectItem value="author">{t("filter.authors")}</SelectItem>
            <SelectItem value="work">{t("filter.works")}</SelectItem>
            <SelectItem value="place">{t("filter.places")}</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterRegion || "all"} onValueChange={(v) => onFilterRegionChange(v === "all" ? "" : v)}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder={t("filter.byRegion")} />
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

      {/* Reset */}
      {(filterType !== "all" || filterRegion || searchQuery) && (
        <Button variant="ghost" size="sm" onClick={onReset} className="w-full">
          {t("filter.reset")}
        </Button>
      )}
    </div>
  )
}
