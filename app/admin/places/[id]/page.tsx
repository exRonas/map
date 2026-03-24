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
import { regions } from "@/lib/mock-data"

const PLACE_TYPES = [
  { value: "museum", label: "Музей" },
  { value: "landmark", label: "Памятник/монумент" },
  { value: "memorial", label: "Мемориал" },
  { value: "literary", label: "Литературное место" },
  { value: "nature", label: "Природный объект" },
]

function PlaceEditPageContent({ id }: { id: string }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name_ru: "", name_kz: "",
    description_ru: "", description_kz: "",
    place_type: "landmark",
    region_id: "", lat: "52.28", lng: "76.97",
    status: "draft" as "draft" | "published",
    image: "",
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(`/api/places/${id}`)
      .then((r) => r.json())
      .then((res) => {
        const data = res.place || res
        setForm({
          name_ru: data.name_ru ?? "",
          name_kz: data.name_kz ?? "",
          description_ru: data.description_ru ?? "",
          description_kz: data.description_kz ?? "",
          place_type: data.place_type ?? "landmark",
          region_id: data.region_id ?? "",
          lat: data.lat?.toString() ?? "52.28",
          lng: data.lng?.toString() ?? "76.97",
          status: data.status ?? "draft",
          image: data.image ?? "",
        })
        setLoading(false)
      })
  }, [id])

  function set(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    if (!form.name_ru.trim()) { setError("Введите название"); return }
    setSaving(true); setError("")
    try {
      const res = await fetch(`/api/places/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          lat: parseFloat(form.lat) || 52.28,
          lng: parseFloat(form.lng) || 76.97,
        }),
      })
      if (!res.ok) { setError("Ошибка сохранения"); return }
      router.push("/admin/places")
    } catch { setError("Ошибка соединения") }
    finally { setSaving(false) }
  }

  if (loading) return <div className="py-16 text-center text-muted-foreground">Загрузка...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/places"><ArrowLeft className="h-4 w-4" />Назад</Link>
        </Button>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Редактировать: {form.name_ru}
        </h1>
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
              <CardHeader><CardTitle>Данные места</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Название (рус.) *</Label>
                    <Input value={form.name_ru} onChange={(e) => set("name_ru", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Название (каз.)</Label>
                    <Input value={form.name_kz} onChange={(e) => set("name_kz", e.target.value)} />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Тип места</Label>
                    <Select value={form.place_type} onValueChange={(v) => set("place_type", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {PLACE_TYPES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Широта *</Label>
                    <Input type="number" step="any" value={form.lat} onChange={(e) => set("lat", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Долгота *</Label>
                    <Input type="number" step="any" value={form.lng} onChange={(e) => set("lng", e.target.value)} />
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
              <CardHeader><CardTitle>Фото</CardTitle></CardHeader>
              <CardContent>
                <ImageUpload value={form.image} onChange={(v) => set("image", v ?? "")} variant="place" />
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
                minHeight={280}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button asChild variant="outline"><Link href="/admin/places">Отмена</Link></Button>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </div>
  )
}

export default function PlaceEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <I18nProvider>
      <PlaceEditPageContent id={id} />
    </I18nProvider>
  )
}
