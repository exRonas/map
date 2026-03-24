import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { hashPassword } from "@/lib/auth"
import { randomUUID } from "crypto"

export async function GET() {
  const db = getDB()
  const users = db.prepare("SELECT id, name, email, role, created_at, last_login FROM users ORDER BY created_at DESC").all()
  return NextResponse.json(users)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const db = getDB()
    const id = randomUUID()

    db.prepare(
      "INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)"
    ).run(id, body.name, body.email, hashPassword(body.password), body.role ?? "editor")

    return NextResponse.json({ id }, { status: 201 })
  } catch (e: any) {
    if (e?.message?.includes("UNIQUE")) {
      return NextResponse.json({ error: "Пользователь с таким email уже существует" }, { status: 409 })
    }
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
