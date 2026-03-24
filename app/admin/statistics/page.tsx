"use client"

import { useEffect, useState } from "react"
import { Users, BookOpen, MapPin, TrendingUp, Eye } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { I18nProvider } from "@/components/i18n-provider"

interface StatsData {
  totals: { authors: number; works: number; places: number; visits: number }
  published: { authors: number; works: number; places: number }
  topAuthors: Array<{ id: string; name_ru: string; name_kz: string; visits: number }>
  topPlaces: Array<{ id: string; name_ru: string; name_kz: string; visits: number }>
  visitsByDay: Array<{ date: string; count: number }>
}

function StatCard({ icon: Icon, value, label, sublabel }: {
  icon: React.ElementType
  value: number
  label: string
  sublabel?: string
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-serif text-2xl font-bold text-foreground">{value}</p>
            <p className="text-sm text-foreground">{label}</p>
            {sublabel && <p className="text-xs text-muted-foreground">{sublabel}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AdminStatisticsContent() {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/statistics")
      .then((r) => r.json())
      .then((data) => { setStats(data); setLoading(false) })
  }, [])

  if (loading) return <div className="py-16 text-center text-muted-foreground">Загрузка статистики...</div>
  if (!stats) return <div className="py-16 text-center text-destructive">Ошибка загрузки</div>

  const maxVisits = Math.max(...stats.visitsByDay.map((d) => d.count), 1)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Статистика</h1>
        <p className="mt-1 text-sm text-muted-foreground">Сводные данные о содержимом и посещаемости</p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} value={stats.totals.authors} label="Авторов" sublabel={`${stats.published.authors} опубл.`} />
        <StatCard icon={BookOpen} value={stats.totals.works} label="Произведений" sublabel={`${stats.published.works} опубл.`} />
        <StatCard icon={MapPin} value={stats.totals.places} label="Памятных мест" sublabel={`${stats.published.places} опубл.`} />
        <StatCard icon={Eye} value={stats.totals.visits} label="Всего просмотров" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Visits by day */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              Посещения за 30 дней
            </CardTitle>
          </CardHeader>
          <CardContent>
            {stats.visitsByDay.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Нет данных</p>
            ) : (
              <div className="space-y-1.5">
                {stats.visitsByDay.slice(-14).map((d) => (
                  <div key={d.date} className="flex items-center gap-3 text-sm">
                    <span className="w-24 shrink-0 text-muted-foreground">{d.date}</span>
                    <div className="flex-1 overflow-hidden rounded-full bg-muted h-2">
                      <div
                        className="h-2 rounded-full bg-primary transition-all"
                        style={{ width: `${Math.round((d.count / maxVisits) * 100)}%` }}
                      />
                    </div>
                    <span className="w-6 text-right font-medium">{d.count}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top authors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4 text-primary" />
              Популярные авторы
            </CardTitle>
          </CardHeader>
          <CardContent>
            {stats.topAuthors.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Нет данных</p>
            ) : (
              <div className="space-y-3">
                {stats.topAuthors.map((a, i) => (
                  <div key={a.id} className="flex items-center gap-3">
                    <span className="w-5 shrink-0 text-sm font-bold text-muted-foreground">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{a.name_ru}</p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 text-xs">
                      {a.visits} просм.
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top places */}
      {stats.topPlaces.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MapPin className="h-4 w-4 text-primary" />
              Популярные места
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.topPlaces.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="w-5 shrink-0 text-sm font-bold text-muted-foreground">{i + 1}</span>
                  <p className="flex-1 text-sm font-medium text-foreground">{p.name_ru}</p>
                  <Badge variant="secondary" className="text-xs">{p.visits} просм.</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function AdminStatisticsPage() {
  return (
    <I18nProvider>
      <AdminStatisticsContent />
    </I18nProvider>
  )
}
