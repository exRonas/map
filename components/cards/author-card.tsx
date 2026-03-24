"use client"

import Link from "next/link"
import { MapPin, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/i18n-provider"
import type { DbAuthor } from "@/lib/database"
import { getRegionById } from "@/lib/mock-data"

interface AuthorCardProps {
  author: DbAuthor
  compact?: boolean
}

export function AuthorCard({ author, compact }: AuthorCardProps) {
  const { language, t } = useI18n()
  const region = author.region_id ? getRegionById(author.region_id) : null
  const name = language === "ru" ? author.name_ru : author.name_kz
  const bio = language === "ru" ? author.bio_ru : author.bio_kz

  return (
    <Link href={`/authors/${author.id}`}>
      <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-md py-0 gap-0">
        <div className="flex flex-col sm:flex-row">
          {/* Avatar / Photo */}
          <div className="flex h-40 w-full shrink-0 items-center justify-center bg-muted sm:h-auto sm:w-32 overflow-hidden">
            {author.photo && !author.photo.startsWith("/images/placeholder") ? (
              <img
                src={author.photo}
                alt={name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-primary/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-serif text-2xl font-bold text-primary">
                  {name.charAt(0)}
                </div>
                <BookOpen className="h-4 w-4 text-muted-foreground/30" />
              </div>
            )}
          </div>

          <CardContent className="flex-1 p-4">
            <h3 className="font-serif text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {name}
            </h3>

            {author.birth_year && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {author.birth_year}
                {author.death_year ? `–${author.death_year}` : " —"}
              </p>
            )}

            {!compact && bio && (
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
                {bio.replace(/<[^>]*>?/gm, '')}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {region && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  <MapPin className="h-3 w-3" />
                  {region.name[language]}
                </Badge>
              )}
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  )
}
