import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"

export async function POST(req: NextRequest) {
  try {
    const { page_type, entity_id } = await req.json()
    if (!page_type || !entity_id) {
      return NextResponse.json({ error: "Bad request" }, { status: 400 })
    }
    const db = getDB()
    db.prepare("INSERT INTO page_visits (page_type, entity_id) VALUES (?, ?)").run(page_type, entity_id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Ошибка" }, { status: 500 })
  }
}
