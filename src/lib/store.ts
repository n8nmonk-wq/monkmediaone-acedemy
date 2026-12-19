import 'server-only'

import { promises as fs } from 'node:fs'
import path from 'node:path'

import { neon } from '@neondatabase/serverless'

import seedCourses from '../../data/courses.json'
import type { Course, Enquiry } from '@/lib/types'

/*
 * Storage. With DATABASE_URL set (Neon / any Postgres) records live in two tables,
 * each row holding the record as JSON. Tables are created, and courses seeded from
 * data/courses.json, on first use. Without DATABASE_URL it falls back to JSON files
 * in /data, which only works on a server with a writable disk.
 */

/* ---------- Postgres ---------- */
const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null

let ready: Promise<void> | null = null

function db() {
  if (!sql) return null

  ready ??= (async () => {
    await sql`CREATE TABLE IF NOT EXISTS academy_courses (
      slug text PRIMARY KEY,
      position integer NOT NULL DEFAULT 0,
      data jsonb NOT NULL
    )`
    await sql`CREATE TABLE IF NOT EXISTS academy_enquiries (
      id text PRIMARY KEY,
      created_at timestamptz NOT NULL,
      data jsonb NOT NULL
    )`

    const [{ count }] = (await sql`SELECT count(*)::int AS count FROM academy_courses`) as { count: number }[]

    if (count === 0) {
      for (const [i, c] of (seedCourses as Course[]).entries()) {
        await sql`INSERT INTO academy_courses (slug, position, data)
          VALUES (${c.slug}, ${i}, ${JSON.stringify(c)}::jsonb) ON CONFLICT (slug) DO NOTHING`
      }
    }
  })().catch(err => {
    ready = null
    throw err
  })

  return ready.then(() => sql)
}

/* ---------- JSON files (fallback) ---------- */
const DATA_DIR = process.env.ACADEMY_DATA_DIR ?? path.join(process.cwd(), 'data')

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, file), 'utf8')) as T
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return fallback
    throw err
  }
}

async function writeJson(file: string, data: unknown) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const target = path.join(DATA_DIR, file)
  const tmp = `${target}.${process.pid}.tmp`

  await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf8')
  await fs.rename(tmp, target)
}

/* ---------- Courses ---------- */
export async function getCourses({ includeDrafts = false } = {}): Promise<Course[]> {
  const q = await db()

  const all = q
    ? ((await q`SELECT data FROM academy_courses ORDER BY position, slug`) as { data: Course }[]).map(r => r.data)
    : await readJson<Course[]>('courses.json', [])

  return includeDrafts ? all : all.filter(c => c.published)
}

export async function getCourse(slug: string, { includeDrafts = false } = {}) {
  const all = await getCourses({ includeDrafts })

  return all.find(c => c.slug === slug) ?? null
}

export async function saveCourse(course: Course, previousSlug?: string) {
  const all = await getCourses({ includeDrafts: true })
  const key = previousSlug ?? course.slug
  const idx = all.findIndex(c => c.slug === key)

  if (all.some((c, i) => c.slug === course.slug && i !== idx)) {
    throw new Error(`A course with the slug "${course.slug}" already exists.`)
  }

  const q = await db()

  if (q) {
    const data = JSON.stringify(course)

    if (idx === -1) {
      await q`INSERT INTO academy_courses (slug, position, data)
        VALUES (${course.slug}, (SELECT coalesce(max(position), -1) + 1 FROM academy_courses), ${data}::jsonb)`
    } else {
      await q`UPDATE academy_courses SET slug = ${course.slug}, data = ${data}::jsonb WHERE slug = ${key}`
    }

    return
  }

  if (idx === -1) all.push(course)
  else all[idx] = course
  await writeJson('courses.json', all)
}

export async function deleteCourse(slug: string) {
  const q = await db()

  if (q) {
    await q`DELETE FROM academy_courses WHERE slug = ${slug}`

    return
  }

  const all = await getCourses({ includeDrafts: true })

  await writeJson(
    'courses.json',
    all.filter(c => c.slug !== slug)
  )
}

/* ---------- Enquiries ---------- */
export async function getEnquiries(): Promise<Enquiry[]> {
  const q = await db()

  if (q) {
    return ((await q`SELECT data FROM academy_enquiries ORDER BY created_at DESC`) as { data: Enquiry }[]).map(
      r => r.data
    )
  }

  const all = await readJson<Enquiry[]>('enquiries.json', [])

  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addEnquiry(enquiry: Enquiry) {
  const q = await db()

  if (q) {
    await q`INSERT INTO academy_enquiries (id, created_at, data)
      VALUES (${enquiry.id}, ${enquiry.createdAt}, ${JSON.stringify(enquiry)}::jsonb)`

    return
  }

  const all = await readJson<Enquiry[]>('enquiries.json', [])

  all.push(enquiry)
  await writeJson('enquiries.json', all)
}

export async function updateEnquiry(id: string, patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) {
  const q = await db()

  if (q) {
    const rows = await q`UPDATE academy_enquiries SET data = data || ${JSON.stringify(patch)}::jsonb
      WHERE id = ${id} RETURNING id`

    if (rows.length === 0) throw new Error('Enquiry not found')

    return
  }

  const all = await readJson<Enquiry[]>('enquiries.json', [])
  const item = all.find(e => e.id === id)

  if (!item) throw new Error('Enquiry not found')
  Object.assign(item, patch)
  await writeJson('enquiries.json', all)
}

export async function deleteEnquiry(id: string) {
  const q = await db()

  if (q) {
    await q`DELETE FROM academy_enquiries WHERE id = ${id}`

    return
  }

  const all = await readJson<Enquiry[]>('enquiries.json', [])

  await writeJson(
    'enquiries.json',
    all.filter(e => e.id !== id)
  )
}
