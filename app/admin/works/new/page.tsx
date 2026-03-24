"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { I18nProvider } from "@/components/i18n-provider"
import { ImageUpload } from "@/components/admin/image-upload"
import { LocalizedEditor } from "@/components/editor/localized-editor"
import { regions } from "@/lib/mock-data"
import type { DbAuthor } from "@/lib/database"

const EMPTY = {
  title_ru: "", title_kz: "",
  description_ru: "", description_kz: "",
  author_id: "", year: "",
  region_id: "", lat: "", lng: "",
  status: "draft" as "draft" | "published",
  cover_image: "",
}

function WorkNewPageContent() {
  const router = useRouter()
  const [form, setForm] = useState(EMPTY)
  const [authors, setAuthors] = useState<DbAuthor[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/authors").then((r) => r.json()).then(setAuthors)
  }, [])

  function set(key: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    if (!form.title_ru.trim()) { setError("Введите название (рус.)"); return }
    setSaving(true); setError("")
    try {
      const res = await fetch("/api/works", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          year: form.year ? parseInt(form.year) : null,
          lat: form.lat ? parseFloat(form.lat) : null,
          lng: form.lng ? parseFloat(form.lng) : null,
          author_id: form.author_id || null,
        }),
      })
      if (!res.ok) { setError("Ошибка сохранения"); return }
      router.push("/admin/works")
    } catch { setError("Ошибка соединения") }
    finally { setSaving(false) }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/works"><ArrowLeft className="h-4 w-4" />Назад</Link>
        </Button>
        <h1 className="font-serif text-2xl font-bold text-foreground">Новое произведение</h1>
      </div>

      {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

      <Tabs defaultValue="basic">
        <TabsList>
          <TabsTrigger value="basic">Основное</TabsTrigger>
          <TabsTrigger value="desc">Описание</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
            <Card>
              <CardHeader><CardTitle>Данные произведения</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Название (рус.) *</Label>
                    <Input value={form.title_ru} onChange={(e) => set("title_ru", e.target.value)} placeholder="Название" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Название (каз.)</Label>
                    <Input value={form.title_kz} onChange={(e) => set("title_kz", e.target.value)} placeholder="Атауы" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Автор</Label>
                    <Select value={form.author_id} onValueChange={(v) => set("author_id", v)}>
                      <SelectTrigger><SelectValue placeholder="Выберите автора..." /></SelectTrigger>
                      <SelectContent>
                        {authors.map((a) => (
                          <SelectItem key={a.id} value={a.id}>{a.name_ru}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Год</Label>
                    <Input type="number" value={form.year} onChange={(e) => set("year", e.target.value)} placeholder="1920" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Район/Город</Label>
                  <Select value={form.region_id} onValueChange={(v) => set("region_id", v)}>
                    <SelectTrigger><SelectValue placeholder="Выберите..." /></SelectTrigger>
                    <SelectContent>
                      {regions.map((r) => (
                        <SelectItem key={r.id} value={r.id}>{r.name.ru}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Широта</Label>
                    <Input type="number" step="any" value={form.lat} onChange={(e) => set("lat", e.target.value)} placeholder="52.28" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Долгота</Label>
                    <Input type="number" step="any" value={form.lng} onChange={(e) => set("lng", e.target.value)} placeholder="76.97" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Статус</Label>
                  <Select value={form.status} onValueChange={(v: "draft" | "published") => set("status", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Черновик</SelectItem>
                      <SelectItem value="published">Опубликовано</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Обложка</CardTitle></CardHeader>
              <CardContent>
                <ImageUpload
                  value={form.cover_image}
                  onChange={(v) => set("cover_image", v ?? "")}
                  variant="place"
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="desc" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Описание</CardTitle></CardHeader>
            <CardContent>
              <LocalizedEditor
                value={{ ru: form.description_ru, kz: form.description_kz }}
                onChange={(v) => setForm((prev) => ({ ...prev, description_ru: v.ru, description_kz: v.kz }))}
                placeholder={{ ru: "Описание на русском...", kz: "Сипаттама қазақша..." }}
                minHeight={280}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button asChild variant="outline"><Link href="/admin/works">Отмена</Link></Button>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </div>
  )
}

export default function WorkNewPage() {
  return (
    <I18nProvider>
      <WorkNewPageContent />
    </I18nProvider>
  )
}
