import crypto from "crypto"

const SECRET = process.env.AUTH_SECRET ?? "literary-map-pavlodar-2024"

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + SECRET).digest("hex")
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

export interface SessionPayload {
  userId: string
  role: string
  name: string
}

export function createSessionToken(payload: SessionPayload): string {
  const data = JSON.stringify({
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  })
  const sig = crypto.createHmac("sha256", SECRET).update(data).digest("hex")
  return Buffer.from(`${data}.${sig}`).toString("base64url")
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const decoded = Buffer.from(token, "base64url").toString()
    const dotIdx = decoded.lastIndexOf(".")
    if (dotIdx === -1) return null

    const data = decoded.substring(0, dotIdx)
    const sig = decoded.substring(dotIdx + 1)

    const expected = crypto.createHmac("sha256", SECRET).update(data).digest("hex")
    if (sig.length !== expected.length) return null
    if (!crypto.timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(expected, "hex"))) return null

    const parsed = JSON.parse(data)
    if (Date.now() > parsed.exp) return null

    return { userId: parsed.userId, role: parsed.role, name: parsed.name }
  } catch {
    return null
  }
}
