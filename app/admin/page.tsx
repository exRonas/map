"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Users, BookOpen, Landmark, Eye, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/i18n-provider"
import type { DbAuthor } from "@/lib/database"

interface DashStats {
  totals: { authors: number; works: number; places: number; visits: number }
  published: { authors: number; works: number; places: number }
  topAuthors: DbAuthor[]
}

export default function AdminDashboardPage() {
  const { t } = useI18n()
  const [stats, setStats] = useState<DashStats | null>(null)
  const [recentAuthors, setRecentAuthors] = useState<DbAuthor[]>([])

  useEffect(() => {
    fetch("/api/statistics").then((r) => r.json()).then(setStats)
    fetch("/api/authors").then((r) => r.json()).then((data) => setRecentAuthors(data.slice(0, 5)))
  }, [])

  const cards = [
    { title: t("admin.totalAuthors"), value: stats?.totals.authors ?? "—", icon: Users, href: "/admin/authors", color: "text-primary", bg: "bg-primary/10" },
    { title: t("admin.totalWorks"), value: stats?.totals.works ?? "—", icon: BookOpen, href: "/admin/works", color: "text-accent", bg: "bg-accent/10" },
    { title: t("admin.totalPlaces"), value: stats?.totals.places ?? "—", icon: Landmark, href: "/admin/places", color: "text-chart-3", bg: "bg-chart-3/10" },
    { title: t("admin.totalVisits"), value: stats?.totals.visits ?? "—", icon: Eye, href: "/admin/statistics", color: "text-chart-5", bg: "bg-chart-5/10" },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-foreground">{t("admin.dashboard")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Обзор содержимого и активности</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{card.title}</p>
                    <p className="mt-1 text-2xl font-bold text-foreground">{card.value}</p>
                  </div>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bg}`}>
                    <card.icon className={`h-5 w-5 ${card.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-serif">{t("admin.recentActivity")}</CardTitle>
            <Button asChild variant="ghost" size="sm" className="gap-1">
              <Link href="/admin/authors">{t("recent.viewAll")}<ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {recentAuthors.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">Нет данных</p>
          ) : (
            <div className="space-y-3">
              {recentAuthors.map((author) => (
                <div key={author.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    {author.photo ? (
                      <img src={author.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {author.name_ru.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{author.name_ru}</p>
                      <p className="text-xs text-muted-foreground">{t("admin.authors")} · {author.updated_at?.split("T")[0]}</p>
                    </div>
                  </div>
                  <Badge variant={author.status === "published" ? "default" : "secondary"} className="text-xs">
                    {t(`admin.${author.status}`)}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
