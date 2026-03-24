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
import type { DbAuthor } from "@/lib/database"

function AdminAuthorsPageContent() {
  const [authors, setAuthors] = useState<(DbAuthor & { visit_count: number })[]>([])
  const [loading, setLoading] = useState(true)

  function loadAuthors() {
    fetch("/api/authors")
      .then((r) => r.json())
      .then((data) => { setAuthors(data); setLoading(false) })
  }

  useEffect(() => { loadAuthors() }, [])

  async function handleDelete(id: string) {
    await fetch(`/api/authors/${id}`, { method: "DELETE" })
    loadAuthors()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Авторы</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Всего: {authors.length}
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/admin/authors/new">
            <Plus className="h-4 w-4" />
            Добавить автора
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-muted-foreground">Загрузка...</div>
      ) : authors.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">Авторов пока нет</div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Автор</TableHead>
                <TableHead>Годы</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead className="text-right">Посещений</TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {authors.map((a) => (
                <TableRow key={a.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {a.photo ? (
                        <img src={a.photo} alt="" className="h-9 w-9 rounded-full object-cover shrink-0" />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {a.name_ru.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-sm text-foreground">{a.name_ru}</p>
                        <p className="text-xs text-muted-foreground">{a.name_kz}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {a.birth_year && <span>{a.birth_year}{a.death_year ? ` – ${a.death_year}` : ""}</span>}
                  </TableCell>
                  <TableCell>
                    <Badge variant={a.status === "published" ? "default" : "secondary"} className="gap-1 text-xs">
                      {a.status === "published"
                        ? <><Eye className="h-3 w-3" />Опубликован</>
                        : <><EyeOff className="h-3 w-3" />Черновик</>
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-sm font-medium">
                    {a.visit_count ?? 0}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button asChild variant="ghost" size="icon-sm">
                        <Link href={`/admin/authors/${a.id}`}>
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
                            <AlertDialogTitle>Удалить автора?</AlertDialogTitle>
                            <AlertDialogDescription>
                              «{a.name_ru}» будет удалён безвозвратно.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Отмена</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(a.id)}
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

export default function AdminAuthorsPage() {
  return (
    <I18nProvider>
      <AdminAuthorsPageContent />
    </I18nProvider>
  )
}
