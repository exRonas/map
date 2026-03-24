"use client"

import { useState, useEffect, use } from "react"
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
import { EntityPicker } from "@/components/admin/entity-picker"
import { regions } from "@/lib/mock-data"

function AuthorEditPageContent({ id }: { id: string }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name_ru: "", name_kz: "",
    bio_ru: "", bio_kz: "",
    birth_year: "", death_year: "",
    region_id: "", lat: "", lng: "",
    status: "draft" as "draft" | "published",
    photo: "",
    workIds: [] as string[],
    placeIds: [] as string[],
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(`/api/authors/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setForm({
          name_ru: data.name_ru ?? "",
          name_kz: data.name_kz ?? "",
          bio_ru: data.bio_ru ?? "",
          bio_kz: data.bio_kz ?? "",
          birth_year: data.birth_year?.toString() ?? "",
          death_year: data.death_year?.toString() ?? "",
          region_id: data.region_id ?? "",
          lat: data.lat?.toString() ?? "",
          lng: data.lng?.toString() ?? "",
          status: data.status ?? "draft",
          photo: data.photo ?? "",
          workIds: data.works?.map((w: any) => w.id) || [],
          placeIds: data.places?.map((p: any) => p.id) || [],
        })
        setLoading(false)
      })
  }, [id])

  function set(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    if (!form.name_ru.trim()) { setError("Введите имя автора (рус.)"); return }
    setSaving(true); setError("")
    try {
      const res = await fetch(`/api/authors/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          birth_year: form.birth_year ? parseInt(form.birth_year) : null,
          death_year: form.death_year ? parseInt(form.death_year) : null,
          lat: form.lat ? parseFloat(form.lat) : null,
          lng: form.lng ? parseFloat(form.lng) : null,
        }),
      })
      if (!res.ok) { setError("Ошибка сохранения"); return }
      router.push("/admin/authors")
    } catch { setError("Ошибка соединения") }
    finally { setSaving(false) }
  }

  if (loading) return <div className="py-16 text-center text-muted-foreground">Загрузка...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/authors"><ArrowLeft className="h-4 w-4" />Назад</Link>
        </Button>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Редактировать: {form.name_ru}
        </h1>
      </div>

      {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

      <Tabs defaultValue="basic">
        <TabsList>
          <TabsTrigger value="basic">Основное</TabsTrigger>
          <TabsTrigger value="bio">Биография</TabsTrigger>
          <TabsTrigger value="links">Связи</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
            <Card>
              <CardHeader><CardTitle>Данные автора</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Имя (рус.) *</Label>
                    <Input value={form.name_ru} onChange={(e) => set("name_ru", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Имя (каз.)</Label>
                    <Input value={form.name_kz} onChange={(e) => set("name_kz", e.target.value)} />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Год рождения</Label>
                    <Input type="number" value={form.birth_year} onChange={(e) => set("birth_year", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Год смерти</Label>
                    <Input type="number" value={form.death_year} onChange={(e) => set("death_year", e.target.value)} />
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
                    <Label>Широта (lat)</Label>
                    <Input type="number" step="any" value={form.lat} onChange={(e) => set("lat", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Долгота (lng)</Label>
                    <Input type="number" step="any" value={form.lng} onChange={(e) => set("lng", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Статус публикации</Label>
                  <Select value={form.status} onValueChange={(v: "draft" | "published") => set("status", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Черновик</SelectItem>
                      <SelectItem value="published">Опубликован</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <div>
              <Card>
                <CardHeader><CardTitle>Фото</CardTitle></CardHeader>
                <CardContent>
                  <ImageUpload
                    value={form.photo}
                    onChange={(v) => set("photo", v ?? "")}
                    variant="author"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="bio" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Биография</CardTitle></CardHeader>
            <CardContent>
              <LocalizedEditor
                value={{ ru: form.bio_ru, kz: form.bio_kz }}
                onChange={(v) => setForm((prev) => ({ ...prev, bio_ru: v.ru, bio_kz: v.kz }))}
                minHeight={300}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="links" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Произведения</CardTitle></CardHeader>
              <CardContent>
                <EntityPicker
                  type="works"
                  selectedIds={form.workIds}
                  onChange={(ids) => setForm(prev => ({ ...prev, workIds: ids }))}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Памятные места</CardTitle></CardHeader>
              <CardContent>
                <EntityPicker
                  type="places"
                  selectedIds={form.placeIds}
                  onChange={(ids) => setForm(prev => ({ ...prev, placeIds: ids }))}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button asChild variant="outline"><Link href="/admin/authors">Отмена</Link></Button>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </div>
  )
}

export default function AuthorEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <I18nProvider>
      <AuthorEditPageContent id={id} />
    </I18nProvider>
  )
}
