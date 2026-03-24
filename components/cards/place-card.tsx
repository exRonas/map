"use client"

import Link from "next/link"
import { MapPin, Landmark } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/i18n-provider"
import type { DbPlace } from "@/lib/database"
import { getRegionById } from "@/lib/mock-data"

interface PlaceCardProps {
  place: DbPlace
}

export function PlaceCard({ place }: PlaceCardProps) {
  const { language, t } = useI18n()
  const region = place.region_id ? getRegionById(place.region_id) : null
  const placeTypeKey = `places.${place.place_type}` as any
  const name = language === "ru" ? place.name_ru : place.name_kz
  const desc = language === "ru" ? place.description_ru : place.description_kz

  return (
    <Link href={`/places/${place.id}`}>
      <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-md py-0 gap-0">
        {/* Image / placeholder */}
        <div className="flex h-40 items-center justify-center overflow-hidden bg-muted">
          {place.image && !place.image.startsWith("/images/placeholder") ? (
            <img
              src={place.image}
              alt={name}
              className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted">
              <Landmark className="h-10 w-10 text-muted-foreground/30" />
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <h3 className="font-serif text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>

          {desc && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
              {desc.replace(/<[^>]*>?/gm, '')}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {t(placeTypeKey)}
            </Badge>
            {region && (
              <Badge variant="outline" className="gap-1 text-xs">
                <MapPin className="h-3 w-3" />
                {region.name[language]}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
