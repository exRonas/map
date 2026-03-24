"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { I18nProvider } from "@/components/i18n-provider"
import type { DbPlace } from "@/lib/database"

const PLACE_TYPE_LABELS: Record<string, string> = {
  museum: "Музей",
  landmark: "Памятник",
  memorial: "Мемориал",
  literary: "Литературное место",
  nature: "Природный объект",
}

function AdminPlacesPageContent() {
  const [places, setPlaces] = useState<DbPlace[]>([])
  const [loading, setLoading] = useState(true)

  function loadPlaces() {
    fetch("/api/places")
      .then((r) => r.json())
      .then((data) => { setPlaces(data); setLoading(false) })
  }

  useEffect(() => { loadPlaces() }, [])

  async function handleDelete(id: string) {
    await fetch(`/api/places/${id}`, { method: "DELETE" })
    loadPlaces()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Памятные места</h1>
          <p className="mt-1 text-sm text-muted-foreground">Всего: {places.length}</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/admin/places/new">
            <Plus className="h-4 w-4" />
            Добавить место
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-muted-foreground">Загрузка...</div>
      ) : places.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">Мест пока нет</div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Название</TableHead>
                <TableHead>Тип</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {places.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm text-foreground">{p.name_ru}</p>
                      <p className="text-xs text-muted-foreground">{p.name_kz}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {PLACE_TYPE_LABELS[p.place_type] ?? p.place_type}
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.status === "published" ? "default" : "secondary"} className="gap-1 text-xs">
                      {p.status === "published"
                        ? <><Eye className="h-3 w-3" />Опубликовано</>
                        : <><EyeOff className="h-3 w-3" />Черновик</>
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button asChild variant="ghost" size="icon-sm">
                        <Link href={`/admin/places/${p.id}`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon-sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Удалить место?</AlertDialogTitle>
                            <AlertDialogDescription>«{p.name_ru}» будет удалено безвозвратно.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Отмена</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(p.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Удалить
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

export default function AdminPlacesPage() {
  return (
    <I18nProvider>
      <AdminPlacesPageContent />
    </I18nProvider>
  )
}
