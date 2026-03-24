"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { useI18n } from "@/components/i18n-provider"

type RegionInfo = { ru: string; kz: string }

const REGION_NAMES: Record<string, RegionInfo> = {
  KZ11: { ru: "Акмолинская область", kz: "Ақмола облысы" },
  KZ15: { ru: "Актюбинская область", kz: "Ақтөбе облысы" },
  KZ19: { ru: "Алматинская область", kz: "Алматы облысы" },
  KZ23: { ru: "Атырауская область", kz: "Атырау облысы" },
  KZ10: { ru: "Абайская область", kz: "Абай облысы" },
  KZ31: { ru: "Жамбылская область", kz: "Жамбыл облысы" },
  KZ62: { ru: "Улытауская область", kz: "Ұлытау облысы" },
  KZ39: { ru: "Костанайская область", kz: "Қостанай облысы" },
  KZ43: { ru: "Кызылординская область", kz: "Қызылорда облысы" },
  KZ47: { ru: "Мангистауская область", kz: "Маңғыстау облысы" },
  KZ59: { ru: "Северо-Казахстанская область", kz: "Солтүстік Қазақстан облысы" },
  KZ55: { ru: "Павлодарская область", kz: "Павлодар облысы" },
  KZ61: { ru: "Туркестанская область", kz: "Түркістан облысы" },
  KZ75: { ru: "г. Алматы", kz: "Алматы қ." },
  KZ71: { ru: "г. Астана", kz: "Астана қ." },
  KZ79: { ru: "г. Шымкент", kz: "Шымкент қ." },
  KZ63: { ru: "Западно-Казахстанская область", kz: "Батыс Қазақстан облысы" },
  KZ35: { ru: "Карагандинская область", kz: "Қарағанды облысы" },
  KZ33: { ru: "Жетісуская область", kz: "Жетісу облысы" },
  KZ63b: { ru: "Восточно-Казахстанская область", kz: "Шығыс Қазақстан облысы" },
}

interface TooltipState {
  name: string
  x: number
  y: number
}

export function KazakhstanSvgMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [svgContent, setSvgContent] = useState("")
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { language } = useI18n()

  useEffect(() => {
    fetch("/kz.svg")
      .then((r) => r.text())
      .then((text) => {
        // Remove XML declaration and strip width/height so SVG scales responsively
        const cleaned = text
          .replace(/<\?xml[^?]*\?>/g, "")
          .replace(/<!--[\s\S]*?-->/g, "")
          .replace(/width="\d+"/, 'width="100%"')
          .replace(/height="\d+"/, 'height="100%"')
        setSvgContent(cleaned)
      })
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = containerRef.current
      if (!el) return

      const target = (e.target as Element).closest("path[id]")
      if (target) {
        const id = target.getAttribute("id") ?? ""
        if (REGION_NAMES[id]) {
          const rect = el.getBoundingClientRect()
          setHoveredId(id)
          setTooltip({
            name: REGION_NAMES[id][language],
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          })
          return
        }
      }
      setHoveredId(null)
      setTooltip(null)
    },
    [language]
  )

  const handleMouseLeave = useCallback(() => {
    setHoveredId(null)
    setTooltip(null)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || !svgContent) return

    el.addEventListener("mousemove", handleMouseMove)
    el.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      el.removeEventListener("mousemove", handleMouseMove)
      el.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [svgContent, handleMouseMove, handleMouseLeave])

  return (
    <div className="relative select-none" ref={containerRef}>
      {/* CSS overrides for the SVG */}
      <style>{`
        .kz-map-container svg {
          width: 100%;
          height: auto;
          display: block;
        }
        .kz-map-container #features path {
          fill: oklch(0.83 0.035 90);
          stroke: oklch(0.95 0.01 90);
          stroke-width: 0.5;
          transition: fill 0.15s ease;
          cursor: default;
        }
        .kz-map-container #features path:hover {
          fill: oklch(0.74 0.055 90);
        }
        .kz-map-container #KZ55 {
          fill: oklch(0.55 0.10 250) !important;
          cursor: pointer;
        }
        .kz-map-container #KZ55:hover {
          fill: oklch(0.47 0.12 250) !important;
        }
        .kz-map-container circle {
          display: none;
        }
      `}</style>

      <div
        className="kz-map-container"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />

      {/* Tooltip */}
      {tooltip && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-border bg-background/95 px-3 py-1.5 text-sm font-medium text-foreground shadow-md backdrop-blur-sm"
          style={{
            left: Math.min(tooltip.x + 14, (containerRef.current?.clientWidth ?? 600) - 200),
            top: Math.max(tooltip.y - 38, 4),
          }}
        >
          {tooltip.name}
          {hoveredId === "KZ55" && (
            <span className="ml-2 text-xs text-primary opacity-80">
              {language === "ru" ? "· Павлодарская область" : "· Павлодар облысы"}
            </span>
          )}
        </div>
      )}

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-5 rounded-sm"
            style={{ background: "oklch(0.55 0.10 250)" }}
          />
          <span>{language === "ru" ? "Павлодарская область" : "Павлодар облысы"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-5 rounded-sm"
            style={{ background: "oklch(0.83 0.035 90)" }}
          />
          <span>{language === "ru" ? "Другие регионы" : "Басқа аймақтар"}</span>
        </div>
      </div>
    </div>
  )
}
