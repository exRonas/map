import { NextResponse } from "next/server"
import { getDB } from "@/lib/database"

export async function GET() {
  const db = getDB()

  const totalAuthors = (db.prepare("SELECT COUNT(*) as c FROM authors").get() as { c: number }).c
  const totalWorks = (db.prepare("SELECT COUNT(*) as c FROM works").get() as { c: number }).c
  const totalPlaces = (db.prepare("SELECT COUNT(*) as c FROM places").get() as { c: number }).c
  const totalVisits = (db.prepare("SELECT COUNT(*) as c FROM page_visits").get() as { c: number }).c

  const publishedAuthors = (db.prepare("SELECT COUNT(*) as c FROM authors WHERE status='published'").get() as { c: number }).c
  const publishedWorks = (db.prepare("SELECT COUNT(*) as c FROM works WHERE status='published'").get() as { c: number }).c
  const publishedPlaces = (db.prepare("SELECT COUNT(*) as c FROM places WHERE status='published'").get() as { c: number }).c

  const topAuthors = db.prepare(`
    SELECT a.id, a.name_ru, a.name_kz, COUNT(pv.id) as visits
    FROM authors a
    LEFT JOIN page_visits pv ON pv.entity_id = a.id AND pv.page_type = 'author'
    GROUP BY a.id
    ORDER BY visits DESC
    LIMIT 10
  `).all()

  const topPlaces = db.prepare(`
    SELECT p.id, p.name_ru, p.name_kz, COUNT(pv.id) as visits
    FROM places p
    LEFT JOIN page_visits pv ON pv.entity_id = p.id AND pv.page_type = 'place'
    GROUP BY p.id
    ORDER BY visits DESC
    LIMIT 5
  `).all()

  const visitsByDay = db.prepare(`
    SELECT DATE(visited_at) as date, COUNT(*) as count
    FROM page_visits
    WHERE visited_at >= datetime('now', '-30 days')
    GROUP BY DATE(visited_at)
    ORDER BY date ASC
  `).all()

  return NextResponse.json({
    totals: { authors: totalAuthors, works: totalWorks, places: totalPlaces, visits: totalVisits },
    published: { authors: publishedAuthors, works: publishedWorks, places: publishedPlaces },
    topAuthors,
    topPlaces,
    visitsByDay,
  })
}
