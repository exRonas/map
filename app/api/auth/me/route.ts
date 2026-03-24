import { NextRequest, NextResponse } from "next/server"
import { verifySessionToken } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth-session")?.value
  if (!token) return NextResponse.json({ user: null })

  const payload = verifySessionToken(token)
  if (!payload) return NextResponse.json({ user: null })

  return NextResponse.json({ user: payload })
}
