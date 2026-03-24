import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const author = db.prepare("SELECT * FROM authors WHERE id = ?").get(id)
  if (!author) return NextResponse.json({ error: "Не найден" }, { status: 404 })

  const works = db.prepare(
    "SELECT w.* FROM works w JOIN author_works aw ON w.id = aw.work_id WHERE aw.author_id = ?"
  ).all(id)
  const places = db.prepare(
    "SELECT p.* FROM places p JOIN author_places ap ON p.id = ap.place_id WHERE ap.author_id = ?"
  ).all(id)

  return NextResponse.json({ ...author, works, places })
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const db = getDB()

  db.prepare(`
    UPDATE authors SET
      name_ru = ?, name_kz = ?,
      bio_ru = ?, bio_kz = ?,
      birth_year = ?, death_year = ?,
      region_id = ?, lat = ?, lng = ?,
      status = ?, photo = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    body.name_ru, body.name_kz,
    body.bio_ru ?? null, body.bio_kz ?? null,
    body.birth_year ?? null, body.death_year ?? null,
    body.region_id ?? null, body.lat ?? null, body.lng ?? null,
    body.status ?? "draft", body.photo ?? null,
    id
  )

  // Resync relations
  db.prepare("DELETE FROM author_works WHERE author_id = ?").run(id)
  db.prepare("DELETE FROM author_places WHERE author_id = ?").run(id)

  if (body.workIds?.length) {
    const linkWork = db.prepare("INSERT OR IGNORE INTO author_works (author_id, work_id) VALUES (?, ?)")
    for (const wid of body.workIds) linkWork.run(id, wid)
  }
  if (body.placeIds?.length) {
    const linkPlace = db.prepare("INSERT OR IGNORE INTO author_places (author_id, place_id) VALUES (?, ?)")
    for (const pid of body.placeIds) linkPlace.run(id, pid)
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  db.prepare("DELETE FROM author_works WHERE author_id = ?").run(id)
  db.prepare("DELETE FROM author_places WHERE author_id = ?").run(id)
  db.prepare("DELETE FROM authors WHERE id = ?").run(id)
  return NextResponse.json({ ok: true })
}
