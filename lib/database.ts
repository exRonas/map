import Database from "better-sqlite3"
import path from "path"
import fs from "fs"
import { hashPassword } from "./auth"

const DATA_DIR = path.join(process.cwd(), "data")
const DB_PATH = path.join(DATA_DIR, "literary-map.db")

let _db: Database.Database | null = null

export function getDB(): Database.Database {
  if (_db) return _db

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  _db = new Database(DB_PATH)
  _db.pragma("journal_mode = WAL")
  _db.pragma("foreign_keys = ON")

  initSchema(_db)
  return _db
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role       TEXT NOT NULL DEFAULT 'editor',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      last_login TEXT
    );

    CREATE TABLE IF NOT EXISTS authors (
      id          TEXT PRIMARY KEY,
      name_ru     TEXT NOT NULL,
      name_kz     TEXT NOT NULL,
      bio_ru      TEXT,
      bio_kz      TEXT,
      birth_year  INTEGER,
      death_year  INTEGER,
      region_id   TEXT,
      lat         REAL,
      lng         REAL,
      status      TEXT NOT NULL DEFAULT 'draft',
      photo       TEXT,
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS works (
      id           TEXT PRIMARY KEY,
      title_ru     TEXT NOT NULL,
      title_kz     TEXT NOT NULL,
      description_ru TEXT,
      description_kz TEXT,
      author_id    TEXT,
      year         INTEGER,
      region_id    TEXT,
      lat          REAL,
      lng          REAL,
      cover_image  TEXT,
      status       TEXT NOT NULL DEFAULT 'draft',
      created_at   TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS places (
      id             TEXT PRIMARY KEY,
      name_ru        TEXT NOT NULL,
      name_kz        TEXT NOT NULL,
      description_ru TEXT,
      description_kz TEXT,
      place_type     TEXT NOT NULL DEFAULT 'landmark',
      region_id      TEXT,
      lat            REAL NOT NULL DEFAULT 52.28,
      lng            REAL NOT NULL DEFAULT 76.97,
      image          TEXT,
      status         TEXT NOT NULL DEFAULT 'draft',
      created_at     TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at     TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS author_works (
      author_id TEXT NOT NULL,
      work_id   TEXT NOT NULL,
      PRIMARY KEY (author_id, work_id)
    );

    CREATE TABLE IF NOT EXISTS author_places (
      author_id TEXT NOT NULL,
      place_id  TEXT NOT NULL,
      PRIMARY KEY (author_id, place_id)
    );

    CREATE TABLE IF NOT EXISTS place_works (
      place_id TEXT NOT NULL,
      work_id  TEXT NOT NULL,
      PRIMARY KEY (place_id, work_id)
    );

    CREATE TABLE IF NOT EXISTS page_visits (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      page_type  TEXT NOT NULL,
      entity_id  TEXT NOT NULL,
      visited_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)

  seedDefaults(db)
}

function seedDefaults(db: Database.Database) {
  const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c
  if (userCount === 0) {
    db.prepare(
      "INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)"
    ).run("user-admin", "Администратор", "admin", hashPassword("admin"), "admin")
  }

  const authorCount = (db.prepare("SELECT COUNT(*) as c FROM authors").get() as { c: number }).c
  // if (authorCount === 0) {
  //   seedMockData(db)
  // }
}

function seedMockData(db: Database.Database) {
  const insertAuthor = db.prepare(`
    INSERT INTO authors (id, name_ru, name_kz, bio_ru, bio_kz, birth_year, death_year, region_id, lat, lng, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const insertWork = db.prepare(`
    INSERT INTO works (id, title_ru, title_kz, description_ru, description_kz, author_id, year, region_id, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const insertPlace = db.prepare(`
    INSERT INTO places (id, name_ru, name_kz, description_ru, description_kz, place_type, region_id, lat, lng, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const linkAW = db.prepare("INSERT OR IGNORE INTO author_works (author_id, work_id) VALUES (?, ?)")
  const linkAP = db.prepare("INSERT OR IGNORE INTO author_places (author_id, place_id) VALUES (?, ?)")

  const seedAll = db.transaction(() => {
    insertAuthor.run("a1", "Султанмахмут Торайгыров", "Сұлтанмахмұт Торайғыров",
      "Султанмахмут Торайгыров (1893–1920) — казахский поэт, прозаик, публицист, один из основоположников казахской литературы XX века.",
      "Сұлтанмахмұт Торайғыров (1893–1920) — қазақ ақыны, прозаигі, публицисті.",
      1893, 1920, "bayanaul", 50.7939, 75.7004, "published")

    insertAuthor.run("a2", "Павел Васильев", "Павел Васильев",
      "Павел Николаевич Васильев (1910–1937) — русский поэт, один из ярких представителей русской поэзии 1930-х годов.",
      "Павел Николаевич Васильев (1910–1937) — орыс ақыны.",
      1910, 1937, "pavlodar", 52.2873, 76.9674, "published")

    insertAuthor.run("a3", "Жусипбек Аймауытов", "Жүсіпбек Аймауытов",
      "Жусипбек Аймауытов (1889–1931) — казахский писатель, драматург, педагог, один из выдающихся деятелей казахской культуры.",
      "Жүсіпбек Аймауытов (1889–1931) — қазақ жазушысы, драматург, педагог.",
      1889, 1931, "pavlodar", 52.2873, 76.9674, "published")

    insertWork.run("w1", "Қамар сұлу", "Қамар сұлу",
      "Роман в стихах, одно из наиболее значимых произведений казахской литературы начала XX века.",
      "Өлең романы, XX ғасыр басындағы қазақ әдебиетінің маңызды шығармаларының бірі.",
      "a1", 1914, "bayanaul", "published")

    insertWork.run("w2", "Кедей", "Кедей",
      "Поэма, описывающая тяжёлую жизнь казахского народа в начале XX века.",
      "XX ғасыр басындағы қазақ халқының ауыр өмірін суреттейтін поэма.",
      "a1", 1918, "bayanaul", "published")

    insertWork.run("w3", "Соляной бунт", "Тұз толқыны",
      "Поэма о восстании казахских шахтёров на соляных промыслах Павлодарского Прииртышья.",
      "Павлодар Ертісінің тұз кеніштеріндегі қазақ шахтёрлары бүлігі туралы поэма.",
      "a2", 1930, "pavlodar", "published")

    insertPlace.run("p1", "Дом-музей Торайгырова", "Торайғыров үй-мұражайы",
      "Мемориальный музей, посвящённый жизни и творчеству Султанмахмута Торайгырова в Баянаульском районе.",
      "Баянауыл ауданындағы Сұлтанмахмұт Торайғыровтың өміріне арналған мемориалдық мұражай.",
      "museum", "bayanaul", 50.7939, 75.7004, "published")

    insertPlace.run("p2", "Набережная имени Павла Васильева", "Павел Васильев атындағы жағалау",
      "Живописная набережная реки Иртыш в Павлодаре, носящая имя поэта Павла Васильева.",
      "Павлодардағы Ертіс өзенінің жағалауы, ақын Павел Васильевтің атын иеленеді.",
      "landmark", "pavlodar", 52.2873, 76.9674, "published")

    linkAW.run("a1", "w1")
    linkAW.run("a1", "w2")
    linkAW.run("a2", "w3")
    linkAP.run("a1", "p1")
    linkAP.run("a2", "p2")
  })

  seedAll()
}

// ─── Helper query types ───────────────────────────────────────────────────────

export interface DbAuthor {
  id: string
  name_ru: string
  name_kz: string
  bio_ru: string | null
  bio_kz: string | null
  birth_year: number | null
  death_year: number | null
  region_id: string | null
  lat: number | null
  lng: number | null
  status: string
  photo: string | null
  created_at: string
  updated_at: string
  visit_count?: number
}

export interface DbWork {
  id: string
  title_ru: string
  title_kz: string
  description_ru: string | null
  description_kz: string | null
  author_id: string | null
  year: number | null
  region_id: string | null
  cover_image: string | null
  status: string
  created_at: string
  updated_at: string
}

export interface DbPlace {
  id: string
  name_ru: string
  name_kz: string
  description_ru: string | null
  description_kz: string | null
  place_type: string
  region_id: string | null
  lat: number
  lng: number
  image: string | null
  status: string
  created_at: string
  updated_at: string
}

export interface DbUser {
  id: string
  name: string
  email: string
  password_hash: string
  role: string
  created_at: string
  last_login: string | null
}
