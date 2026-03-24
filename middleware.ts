import { NextRequest, NextResponse } from "next/server"

const SECRET = process.env.AUTH_SECRET ?? "literary-map-pavlodar-2024"

function base64urlDecode(str: string): string {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/")
  while (base64.length % 4) base64 += "="
  const binString = atob(base64)
  const bytes = new Uint8Array(binString.length)
  for (let i = 0; i < binString.length; i++) {
    bytes[i] = binString.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

async function verifyToken(token: string): Promise<boolean> {
  try {
    const decoded = base64urlDecode(token)
    const dotIdx = decoded.lastIndexOf(".")
    if (dotIdx === -1) return false

    const data = decoded.substring(0, dotIdx)
    const sig = decoded.substring(dotIdx + 1)

    const encoder = new TextEncoder()
    const cryptoKey = await crypto.subtle.importKey(
      "raw",
      encoder.encode(SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    )

    const sigBytes = new Uint8Array(
      (sig.match(/.{1,2}/g) ?? []).map((b) => parseInt(b, 16))
    )

    const valid = await crypto.subtle.verify("HMAC", cryptoKey, sigBytes, encoder.encode(data))
    if (!valid) return false

    const parsed = JSON.parse(data)
    return Date.now() <= parsed.exp
  } catch {
    return false
  }
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (!pathname.startsWith("/admin")) return NextResponse.next()
  if (pathname === "/admin/login") return NextResponse.next()

  const token = request.cookies.get("auth-session")?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.redirect(new URL("/admin/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
