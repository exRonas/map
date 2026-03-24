import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { hashPassword } from "@/lib/auth"

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const db = getDB()

  if (body.password) {
    db.prepare("UPDATE users SET name = ?, email = ?, role = ?, password_hash = ? WHERE id = ?").run(
      body.name, body.email, body.role, hashPassword(body.password), id
    )
  } else {
    db.prepare("UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?").run(
      body.name, body.email, body.role, id
    )
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  db.prepare("DELETE FROM users WHERE id = ?").run(id)
  return NextResponse.json({ ok: true })
}
