import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const place = db.prepare("SELECT * FROM places WHERE id = ?").get(id)
  if (!place) return NextResponse.json({ error: "Не найден" }, { status: 404 })

  const authors = db.prepare(
    "SELECT a.* FROM authors a JOIN author_places ap ON a.id = ap.author_id WHERE ap.place_id = ?"
  ).all(id)
  const works = db.prepare(
    "SELECT w.* FROM works w JOIN place_works pw ON w.id = pw.work_id WHERE pw.place_id = ?"
  ).all(id)

  return NextResponse.json({ place, authors, works })
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const db = getDB()

  db.prepare(`
    UPDATE places SET
      name_ru = ?, name_kz = ?,
      description_ru = ?, description_kz = ?,
      place_type = ?, region_id = ?,
      lat = ?, lng = ?, image = ?, status = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    body.name_ru, body.name_kz,
    body.description_ru ?? null, body.description_kz ?? null,
    body.place_type ?? "landmark", body.region_id ?? null,
    body.lat ?? 52.28, body.lng ?? 76.97,
    body.image ?? null, body.status ?? "draft",
    id
  )

  db.prepare("DELETE FROM author_places WHERE place_id = ?").run(id)
  db.prepare("DELETE FROM place_works WHERE place_id = ?").run(id)

  if (body.author_ids?.length) {
    const link = db.prepare("INSERT OR IGNORE INTO author_places (author_id, place_id) VALUES (?, ?)")
    for (const aid of body.author_ids) link.run(aid, id)
  }
  if (body.work_ids?.length) {
    const link = db.prepare("INSERT OR IGNORE INTO place_works (place_id, work_id) VALUES (?, ?)")
    for (const wid of body.work_ids) link.run(id, wid)
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  db.prepare("DELETE FROM author_places WHERE place_id = ?").run(id)
  db.prepare("DELETE FROM place_works WHERE place_id = ?").run(id)
  db.prepare("DELETE FROM places WHERE id = ?").run(id)
  return NextResponse.json({ ok: true })
}
