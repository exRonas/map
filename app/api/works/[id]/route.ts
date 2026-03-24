import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const work = db.prepare("SELECT * FROM works WHERE id = ?").get(id)
  if (!work) return NextResponse.json({ error: "Не найден" }, { status: 404 })

  const authors = db.prepare(
    "SELECT a.* FROM authors a JOIN author_works aw ON a.id = aw.author_id WHERE aw.work_id = ?"
  ).all(id)
  const places = db.prepare(
    "SELECT p.* FROM places p JOIN place_works pw ON p.id = pw.place_id WHERE pw.work_id = ?"
  ).all(id)

  return NextResponse.json({ work, authors, places })
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const db = getDB()

  const oldWork = db.prepare("SELECT author_id FROM works WHERE id = ?").get(id) as { author_id: string | null } | undefined
  if (oldWork?.author_id && oldWork.author_id !== body.author_id) {
    db.prepare("DELETE FROM author_works WHERE author_id = ? AND work_id = ?").run(oldWork.author_id, id)
  }

  db.prepare(`
    UPDATE works SET
      title_ru = ?, title_kz = ?,
      description_ru = ?, description_kz = ?,
      author_id = ?, year = ?, region_id = ?,
      lat = ?, lng = ?, cover_image = ?, status = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    body.title_ru, body.title_kz,
    body.description_ru ?? null, body.description_kz ?? null,
    body.author_id ?? null, body.year ?? null, body.region_id ?? null,
    body.lat ?? null, body.lng ?? null,
    body.cover_image ?? null, body.status ?? "draft",
    id
  )

  if (body.author_id) {
    db.prepare("INSERT OR IGNORE INTO author_works (author_id, work_id) VALUES (?, ?)").run(body.author_id, id)
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  db.prepare("DELETE FROM author_works WHERE work_id = ?").run(id)
  db.prepare("DELETE FROM place_works WHERE work_id = ?").run(id)
  db.prepare("DELETE FROM works WHERE id = ?").run(id)
  return NextResponse.json({ ok: true })
}
