"use client"

import { useEffect, useRef, useState, useMemo } from "react"
import { useI18n } from "@/components/i18n-provider"
import type { MapMarker, MarkerType } from "@/lib/types"
import { getAuthorById, getWorkById, getPlaceById } from "@/lib/mock-data"

const PAVLODAR_CENTER: [number, number] = [52.28, 76.97]
const DEFAULT_ZOOM = 7

const MARKER_COLORS: Record<MarkerType, string> = {
  author: "#3b4fb5",
  work: "#8b5e3c",
  place: "#2d8a6e",
}

const MARKER_ICONS: Record<MarkerType, string> = {
  author: "👤",
  work: "📖",
  place: "📍",
}

interface LiteraryMapProps {
  markers: MapMarker[]
  selectedMarker?: string | null
  onMarkerClick?: (marker: MapMarker) => void
  className?: string
  filterType?: MarkerType | "all"
  filterRegion?: string
}

export function LiteraryMap({
  markers,
  selectedMarker,
  onMarkerClick,
  className = "",
  filterType = "all",
  filterRegion = "",
}: LiteraryMapProps) {
  const { language, t } = useI18n()
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersLayerRef = useRef<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  const filteredMarkers = useMemo(() => {
    return markers.filter((m) => {
      if (filterType !== "all" && m.type !== filterType) return false
      if (filterRegion && m.regionId !== filterRegion) return false
      return true
    })
  }, [markers, filterType, filterRegion])

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    let cancelled = false

    async function initMap() {
      const L = (await import("leaflet")).default
      await import("leaflet/dist/leaflet.css")

      if (cancelled || !mapRef.current) return

      const map = L.map(mapRef.current, {
        center: PAVLODAR_CENTER,
        zoom: DEFAULT_ZOOM,
        zoomControl: false,
      })

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map)

      L.control.zoom({ position: "bottomright" }).addTo(map)

      mapInstanceRef.current = map
      markersLayerRef.current = L.layerGroup().addTo(map)
      setIsLoaded(true)
    }

    initMap()

    return () => {
      cancelled = true
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!isLoaded || !mapInstanceRef.current || !markersLayerRef.current) return

    const updateMarkers = async () => {
      const L = (await import("leaflet")).default
      markersLayerRef.current.clearLayers()

      filteredMarkers.forEach((marker) => {
        const color = MARKER_COLORS[marker.type]
        const icon = L.divIcon({
          className: "custom-marker",
          html: `<div style="
            width: 32px; height: 32px;
            background: ${color};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex; align-items: center; justify-content: center;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          ">
            <span style="transform: rotate(45deg); font-size: 14px;">${MARKER_ICONS[marker.type]}</span>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32],
        })

        const leafletMarker = L.marker(
          [marker.coordinates.lat, marker.coordinates.lng],
          { icon }
        )

        const popupContent = buildPopupContent(marker, language, t)
        leafletMarker.bindPopup(popupContent, {
          maxWidth: 280,
          className: "literary-popup",
        })

        leafletMarker.on("click", () => {
          onMarkerClick?.(marker)
        })

        leafletMarker.addTo(markersLayerRef.current)
      })
    }

    updateMarkers()
  }, [isLoaded, filteredMarkers, language, t, onMarkerClick])

  useEffect(() => {
    if (!selectedMarker || !isLoaded || !mapInstanceRef.current) return

    const marker = filteredMarkers.find((m) => m.id === selectedMarker)
    if (marker) {
      mapInstanceRef.current.flyTo(
        [marker.coordinates.lat, marker.coordinates.lng],
        12,
        { duration: 1.2 }
      )
    }
  }, [selectedMarker, filteredMarkers, isLoaded])

  return (
    <div className={`relative overflow-hidden rounded-lg border border-border bg-muted ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted">
          <p className="text-sm text-muted-foreground">{t("map.loading")}</p>
        </div>
      )}
      <div ref={mapRef} className="h-full w-full" style={{ minHeight: "400px" }} />
    </div>
  )
}

function buildPopupContent(
  marker: MapMarker,
  language: "ru" | "kz",
  t: (key: string) => string,
): string {
  const name = marker.name[language]
  const typeLabel = t(`map.legend.${marker.type}`)

  let detailUrl = ""
  let details = ""

  if (marker.type === "author") {
    const author = getAuthorById(marker.entityId)
    detailUrl = `/authors/${marker.entityId}`
    if (author) {
      const years = author.birthYear
        ? `${author.birthYear}${author.deathYear ? `–${author.deathYear}` : ""}`
        : ""
      details = `<p style="margin:4px 0;font-size:12px;color:#666;">${years}</p>`
    }
  } else if (marker.type === "work") {
    const work = getWorkById(marker.entityId)
    if (work) {
      const author = getAuthorById(work.authorId)
      details = author
        ? `<p style="margin:4px 0;font-size:12px;color:#666;">${author.name[language]}</p>`
        : ""
    }
  } else if (marker.type === "place") {
    detailUrl = `/places/${marker.entityId}`
    const place = getPlaceById(marker.entityId)
    if (place) {
      details = `<p style="margin:4px 0;font-size:12px;color:#666;">${t(`places.${place.placeType}`)}</p>`
    }
  }

  return `
    <div style="padding:12px;min-width:180px;">
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
        <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:${MARKER_COLORS[marker.type]}20;color:${MARKER_COLORS[marker.type]};font-weight:500;">${typeLabel}</span>
      </div>
      <h3 style="margin:0;font-size:14px;font-weight:600;font-family:var(--font-serif);">${name}</h3>
      ${details}
      ${detailUrl ? `<a href="${detailUrl}" style="display:inline-block;margin-top:8px;font-size:12px;color:${MARKER_COLORS[marker.type]};text-decoration:none;font-weight:500;">Подробнее &rarr;</a>` : ""}
    </div>
  `
}
