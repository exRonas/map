import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { randomUUID } from "crypto"

export async function GET() {
  const db = getDB()
  const authors = db.prepare(`
    SELECT a.*,
      (SELECT COUNT(*) FROM page_visits WHERE page_type='author' AND entity_id=a.id) as visit_count
    FROM authors a
    ORDER BY a.created_at DESC
  `).all()
  return NextResponse.json(authors)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const db = getDB()
    const id = randomUUID()

    db.prepare(`
      INSERT INTO authors (id, name_ru, name_kz, bio_ru, bio_kz, birth_year, death_year, region_id, lat, lng, status, photo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, body.name_ru, body.name_kz,
      body.bio_ru ?? null, body.bio_kz ?? null,
      body.birth_year ?? null, body.death_year ?? null,
      body.region_id ?? null,
      body.lat ?? null, body.lng ?? null,
      body.status ?? "draft",
      body.photo ?? null
    )

    if (body.workIds?.length) {
      const linkWork = db.prepare("INSERT OR IGNORE INTO author_works (author_id, work_id) VALUES (?, ?)")
      for (const wid of body.workIds) linkWork.run(id, wid)
    }
    if (body.placeIds?.length) {
      const linkPlace = db.prepare("INSERT OR IGNORE INTO author_places (author_id, place_id) VALUES (?, ?)")
      for (const pid of body.placeIds) linkPlace.run(id, pid)
    }

    return NextResponse.json({ id }, { status: 201 })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
