import { NextRequest, NextResponse } from "next/server"
import { getDB } from "@/lib/database"
import { verifyPassword, createSessionToken } from "@/lib/auth"
import type { DbUser } from "@/lib/database"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: "Введите логин и пароль" }, { status: 400 })
    }

    const db = getDB()
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as DbUser | undefined

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: "Неверный логин или пароль" }, { status: 401 })
    }

    db.prepare("UPDATE users SET last_login = datetime('now') WHERE id = ?").run(user.id)

    const token = createSessionToken({ userId: user.id, role: user.role, name: user.name })
    const response = NextResponse.json({ ok: true, role: user.role, name: user.name })
    response.cookies.set("auth-session", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    })
    return response
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}
