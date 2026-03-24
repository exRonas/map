import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { randomUUID } from "crypto"

export async function GET() {
  const db = getDB()
  const works = db.prepare("SELECT * FROM works ORDER BY created_at DESC").all()
  return NextResponse.json(works)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const db = getDB()
    const id = randomUUID()

    db.prepare(`
      INSERT INTO works (id, title_ru, title_kz, description_ru, description_kz, author_id, year, region_id, lat, lng, cover_image, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, body.title_ru, body.title_kz,
      body.description_ru ?? null, body.description_kz ?? null,
      body.author_id ?? null,
      body.year ?? null, body.region_id ?? null,
      body.lat ?? null, body.lng ?? null,
      body.cover_image ?? null,
      body.status ?? "draft"
    )

    if (body.author_id) {
      db.prepare("INSERT OR IGNORE INTO author_works (author_id, work_id) VALUES (?, ?)").run(body.author_id, id)
    }

    return NextResponse.json({ id }, { status: 201 })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
