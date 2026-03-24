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
import type { DbWork } from "@/lib/database"

function AdminWorksPageContent() {
  const [works, setWorks] = useState<DbWork[]>([])
  const [loading, setLoading] = useState(true)

  function loadWorks() {
    fetch("/api/works")
      .then((r) => r.json())
      .then((data) => { setWorks(data); setLoading(false) })
  }

  useEffect(() => { loadWorks() }, [])

  async function handleDelete(id: string) {
    await fetch(`/api/works/${id}`, { method: "DELETE" })
    loadWorks()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Произведения</h1>
          <p className="mt-1 text-sm text-muted-foreground">Всего: {works.length}</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/admin/works/new">
            <Plus className="h-4 w-4" />
            Добавить произведение
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-muted-foreground">Загрузка...</div>
      ) : works.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">Произведений пока нет</div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Произведение</TableHead>
                <TableHead>Год</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {works.map((w) => (
                <TableRow key={w.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm text-foreground">{w.title_ru}</p>
                      <p className="text-xs text-muted-foreground">{w.title_kz}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{w.year ?? "—"}</TableCell>
                  <TableCell>
                    <Badge variant={w.status === "published" ? "default" : "secondary"} className="gap-1 text-xs">
                      {w.status === "published"
                        ? <><Eye className="h-3 w-3" />Опубликовано</>
                        : <><EyeOff className="h-3 w-3" />Черновик</>
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button asChild variant="ghost" size="icon-sm">
                        <Link href={`/admin/works/${w.id}`}>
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
                            <AlertDialogTitle>Удалить произведение?</AlertDialogTitle>
                            <AlertDialogDescription>«{w.title_ru}» будет удалено безвозвратно.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Отмена</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(w.id)}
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

export default function AdminWorksPage() {
  return (
    <I18nProvider>
      <AdminWorksPageContent />
    </I18nProvider>
  )
}
