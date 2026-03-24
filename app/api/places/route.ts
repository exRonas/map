import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { randomUUID } from "crypto"

export async function GET() {
  const db = getDB()
  const places = db.prepare("SELECT * FROM places ORDER BY created_at DESC").all()
  return NextResponse.json(places)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const db = getDB()
    const id = randomUUID()

    db.prepare(`
      INSERT INTO places (id, name_ru, name_kz, description_ru, description_kz, place_type, region_id, lat, lng, image, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, body.name_ru, body.name_kz,
      body.description_ru ?? null, body.description_kz ?? null,
      body.place_type ?? "landmark",
      body.region_id ?? null,
      body.lat ?? 52.28, body.lng ?? 76.97,
      body.image ?? null, body.status ?? "draft"
    )

    if (body.author_ids?.length) {
      const link = db.prepare("INSERT OR IGNORE INTO author_places (author_id, place_id) VALUES (?, ?)")
      for (const aid of body.author_ids) link.run(aid, id)
    }
    if (body.work_ids?.length) {
      const link = db.prepare("INSERT OR IGNORE INTO place_works (place_id, work_id) VALUES (?, ?)")
      for (const wid of body.work_ids) link.run(id, wid)
    }

    return NextResponse.json({ id }, { status: 201 })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
