"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/i18n-provider"
import type { DbWork } from "@/lib/database"

interface WorkCardProps {
  work: DbWork
}

export function WorkCard({ work }: WorkCardProps) {
  const { language } = useI18n()
  const title = language === "ru" ? work.title_ru : work.title_kz
  const desc = language === "ru" ? work.description_ru : work.description_kz

  return (
    <Link href={`/works/${work.id}`}>
      <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-md py-0 gap-0 h-full">
        <CardContent className="p-4">
          <h3 className="font-serif text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          {desc && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
              {desc.replace(/<[^>]*>?/gm, '')}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {work.year && (
              <Badge variant="outline" className="text-xs">
                {work.year}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
