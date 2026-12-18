import 'server-only'

import { promises as fs } from 'node:fs'
import path from 'node:path'

import type { Course, Enquiry } from '@/lib/types'

/*
 * Tiny JSON-file store. Good for a single server (local, VPS, Docker volume).
 * On serverless hosts the filesystem is read-only: swap these functions for a database.
 */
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
  const all = await readJson<Course[]>('courses.json', [])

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

  if (idx === -1) all.push(course)
  else all[idx] = course
  await writeJson('courses.json', all)
}

export async function deleteCourse(slug: string) {
  const all = await getCourses({ includeDrafts: true })

  await writeJson(
    'courses.json',
    all.filter(c => c.slug !== slug)
  )
}

/* ---------- Enquiries ---------- */
export async function getEnquiries(): Promise<Enquiry[]> {
  const all = await readJson<Enquiry[]>('enquiries.json', [])

  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addEnquiry(enquiry: Enquiry) {
  const all = await readJson<Enquiry[]>('enquiries.json', [])

  all.push(enquiry)
  await writeJson('enquiries.json', all)
}

export async function updateEnquiry(id: string, patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) {
  const all = await readJson<Enquiry[]>('enquiries.json', [])
  const item = all.find(e => e.id === id)

  if (!item) throw new Error('Enquiry not found')
  Object.assign(item, patch)
  await writeJson('enquiries.json', all)
}

export async function deleteEnquiry(id: string) {
  const all = await readJson<Enquiry[]>('enquiries.json', [])

  await writeJson(
    'enquiries.json',
    all.filter(e => e.id !== id)
  )
}
