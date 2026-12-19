import 'server-only'

import { promises as fs } from 'node:fs'
import path from 'node:path'

import { cache } from 'react'

import { neon } from '@neondatabase/serverless'

import seedCourses from '../../data/courses.json'
import seedPosts from '../../data/posts.json'
import type { Course, Enquiry, Enrolment, Post, Student } from '@/lib/types'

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

    for (const table of ['academy_students', 'academy_enrolments', 'academy_posts']) {
      await sql.query(`CREATE TABLE IF NOT EXISTS ${table} (
        id text PRIMARY KEY,
        created_at timestamptz NOT NULL,
        data jsonb NOT NULL
      )`)
    }

    await sql`CREATE UNIQUE INDEX IF NOT EXISTS academy_students_email ON academy_students ((lower(data->>'email')))`

    const [{ posts }] = (await sql`SELECT count(*)::int AS posts FROM academy_posts`) as { posts: number }[]

    if (posts === 0) {
      for (const p of seedPosts as Post[]) {
        await sql`INSERT INTO academy_posts (id, created_at, data)
          VALUES (${p.id}, ${p.createdAt}, ${JSON.stringify(p)}::jsonb) ON CONFLICT (id) DO NOTHING`
      }
    }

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
// cache(): one query per render, however many components ask for courses.
const loadCourses = cache(async (): Promise<Course[]> => {
  const q = await db()

  return q
    ? ((await q`SELECT data FROM academy_courses ORDER BY position, slug`) as { data: Course }[]).map(r => r.data)
    : await readJson<Course[]>('courses.json', [])
})

export async function getCourses({ includeDrafts = false } = {}): Promise<Course[]> {
  const all = await loadCourses()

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

/* ---------- Simple record tables: students, enrolments, posts ---------- */
type Row = { id: string; createdAt: string }

function records<T extends Row>(table: string, file: string, seed: T[] = []) {
  const readFile = () => readJson<T[]>(file, seed)

  return {
    async list(): Promise<T[]> {
      const q = await db()

      if (q) return ((await q.query(`SELECT data FROM ${table} ORDER BY created_at DESC`)) as { data: T }[]).map(r => r.data)

      return (await readFile()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    },
    async get(id: string): Promise<T | null> {
      const q = await db()

      if (q) {
        const rows = (await q.query(`SELECT data FROM ${table} WHERE id = $1`, [id])) as { data: T }[]

        return rows[0]?.data ?? null
      }

      return (await readFile()).find(r => r.id === id) ?? null
    },
    async insert(item: T) {
      const q = await db()

      if (q) {
        await q.query(`INSERT INTO ${table} (id, created_at, data) VALUES ($1, $2, $3::jsonb)`, [
          item.id,
          item.createdAt,
          JSON.stringify(item)
        ])

        return
      }

      const all = await readFile()

      all.push(item)
      await writeJson(file, all)
    },
    async update(id: string, patch: Partial<T>) {
      const q = await db()

      if (q) {
        const rows = await q.query(`UPDATE ${table} SET data = data || $2::jsonb WHERE id = $1 RETURNING id`, [
          id,
          JSON.stringify(patch)
        ])

        if (rows.length === 0) throw new Error('Not found')

        return
      }

      const all = await readFile()
      const item = all.find(r => r.id === id)

      if (!item) throw new Error('Not found')
      Object.assign(item, patch)
      await writeJson(file, all)
    },
    async remove(id: string) {
      const q = await db()

      if (q) {
        await q.query(`DELETE FROM ${table} WHERE id = $1`, [id])

        return
      }

      await writeJson(
        file,
        (await readFile()).filter(r => r.id !== id)
      )
    }
  }
}

export const students = records<Student>('academy_students', 'students.json')
export const enrolments = records<Enrolment>('academy_enrolments', 'enrolments.json')
export const posts = records<Post>('academy_posts', 'posts.json', seedPosts as Post[])

export async function findStudentByEmail(email: string) {
  const needle = email.trim().toLowerCase()

  return (await students.list()).find(s => s.email === needle) ?? null
}

export async function enrolmentsFor(studentId: string) {
  return (await enrolments.list()).filter(e => e.studentId === studentId)
}

const loadPosts = cache(() => posts.list())

export async function getPosts({ includeDrafts = false } = {}) {
  const all = [...(await loadPosts())].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  return includeDrafts ? all : all.filter(p => p.published)
}

export async function getPost(slug: string, { includeDrafts = false } = {}) {
  return (await getPosts({ includeDrafts })).find(p => p.slug === slug) ?? null
}
