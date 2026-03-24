"use client"

import { useI18n } from "@/components/i18n-provider"

const legendItems = [
  { type: "author" as const, color: "#3b4fb5", icon: "👤" },
  { type: "work" as const, color: "#8b5e3c", icon: "📖" },
  { type: "place" as const, color: "#2d8a6e", icon: "📍" },
]

export function MapLegend() {
  const { t } = useI18n()

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-card px-4 py-2.5">
      <span className="text-xs font-medium text-foreground">{t("map.legend")}:</span>
      {legendItems.map((item) => (
        <div key={item.type} className="flex items-center gap-1.5">
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-xs"
            style={{ backgroundColor: `${item.color}20`, color: item.color }}
          >
            {item.icon}
          </span>
          <span className="text-xs text-muted-foreground">
            {t(`map.legend.${item.type}`)}
          </span>
        </div>
      ))}
    </div>
  )
}
