'use server'

import { randomUUID } from 'node:crypto'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { z } from 'zod'

import { requireAdmin } from '@/lib/auth'
import * as store from '@/lib/store'
import { CATEGORIES, ENQUIRY_STATUSES, ENROLMENT_STATUSES, FORMATS, LEVELS, MOTIONS, WORD_MAX } from '@/lib/types'
import type { Course, Post } from '@/lib/types'

export type FormState = {
  ok?: boolean
  error?: string
  fieldErrors?: Record<string, string>
  values?: Record<string, string>
}

function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {}

  for (const issue of err.issues) out[String(issue.path[0])] ??= issue.message

  return out
}

/* ------------------------------------------------------------------ */
/* Public: enquiry form                                               */
/* ------------------------------------------------------------------ */
const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please add your name').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,16}$/, 'Please add a valid phone or WhatsApp number'),
  email: z.string().trim().email('That email does not look right').max(120).optional().or(z.literal('')),
  interest: z.string().trim().min(1, 'Pick what you are interested in').max(80),
  message: z.string().trim().max(1000).optional(),
  website: z.string().max(0).optional() // honeypot: must stay empty
})

export async function submitEnquiry(_prev: FormState | undefined, formData: FormData): Promise<FormState> {
  const raw = Object.fromEntries(formData)
  const parsed = enquirySchema.safeParse(raw)

  if (!parsed.success) {
    const values = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, String(v)]))

    return { error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error), values }
  }

  // Bots fill the hidden field; pretend success and drop it.
  if (parsed.data.website) return { ok: true }

  const { email, message, name, phone, interest } = parsed.data
  const rest = { name, phone, interest }

  await store.addEnquiry({
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'new',
    ...rest,
    ...(email ? { email } : {}),
    ...(message ? { message } : {})
  })
  revalidatePath('/admin', 'layout')

  return { ok: true }
}

/* ------------------------------------------------------------------ */
/* Admin: enquiries                                                   */
/* ------------------------------------------------------------------ */
export async function setEnquiryStatus(id: string, status: string) {
  await requireAdmin()
  const parsed = z.enum(ENQUIRY_STATUSES).parse(status)

  await store.updateEnquiry(id, { status: parsed })
  revalidatePath('/admin', 'layout')
}

export async function saveEnquiryNotes(id: string, notes: string) {
  await requireAdmin()
  await store.updateEnquiry(id, { notes: notes.slice(0, 2000) })
  revalidatePath('/admin', 'layout')
}

export async function removeEnquiry(id: string) {
  await requireAdmin()
  await store.deleteEnquiry(id)
  revalidatePath('/admin', 'layout')
}

/* ------------------------------------------------------------------ */
/* Admin: courses                                                     */
/* ------------------------------------------------------------------ */
const lines = z
  .string()
  .optional()
  .transform(v =>
    (v ?? '')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)
  )

const courseSchema = z.object({
  title: z.string().trim().min(3, 'Add a title').max(80),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes'),
  summary: z.string().trim().min(10, 'Add a one-line summary').max(200),
  description: z.string().trim().max(3000).default(''),
  category: z.enum(CATEGORIES),
  level: z.enum(LEVELS),
  format: z.enum(FORMATS),
  weeks: z.coerce.number().int().min(1).max(52),
  hoursPerWeek: z.coerce.number().int().min(1).max(60),
  image: z.string().trim().min(1, 'Add an image path or URL'),
  badge: z.string().trim().max(24).optional(),
  word: z.string().trim().max(WORD_MAX, `Use ${WORD_MAX} letters or fewer`).optional(),
  motion: z.enum(MOTIONS).optional(),
  modules: lines,
  outcomes: lines,
  audience: lines,
  tools: lines,
  requirements: lines,
  featured: z.literal('on').optional(),
  published: z.literal('on').optional()
})

export async function saveCourseAction(
  previousSlug: string | null,
  _prev: FormState | undefined,
  formData: FormData
): Promise<FormState> {
  await requireAdmin()
  const parsed = courseSchema.safeParse(Object.fromEntries(formData))

  if (!parsed.success) return { error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }

  const d = parsed.data

  const course: Course = {
    ...d,
    badge: d.badge || undefined,
    featured: d.featured === 'on',
    published: d.published === 'on',
    updatedAt: new Date().toISOString()
  }

  try {
    await store.saveCourse(course, previousSlug ?? undefined)
  } catch (e) {
    return { error: (e as Error).message, fieldErrors: { slug: 'Already in use' } }
  }

  revalidatePath('/', 'layout')
  redirect('/admin/courses')
}

export async function toggleCoursePublished(slug: string) {
  await requireAdmin()
  const course = await store.getCourse(slug, { includeDrafts: true })

  if (!course) return
  await store.saveCourse({ ...course, published: !course.published, updatedAt: new Date().toISOString() })
  revalidatePath('/', 'layout')
}

export async function removeCourse(slug: string) {
  await requireAdmin()
  await store.deleteCourse(slug)
  revalidatePath('/', 'layout')
}

/* ------------------------------------------------------------------ */
/* Admin: course applications and students                            */
/* ------------------------------------------------------------------ */
export async function setEnrolmentStatus(id: string, status: string) {
  await requireAdmin()
  await store.enrolments.update(id, { status: z.enum(ENROLMENT_STATUSES).parse(status) })
  revalidatePath('/admin', 'layout')
}

export async function saveEnrolmentNote(id: string, note: string) {
  await requireAdmin()
  await store.enrolments.update(id, { note: note.slice(0, 2000) })
  revalidatePath('/admin', 'layout')
}

export async function removeStudent(id: string) {
  await requireAdmin()

  for (const e of await store.enrolmentsFor(id)) await store.enrolments.remove(e.id)
  await store.students.remove(id)
  revalidatePath('/admin', 'layout')
}

/* ------------------------------------------------------------------ */
/* Admin: blog                                                        */
/* ------------------------------------------------------------------ */
const postSchema = z.object({
  title: z.string().trim().min(3, 'Add a title').max(140),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes'),
  excerpt: z.string().trim().min(10, 'Add a short summary').max(300),
  tag: z.string().trim().min(1, 'Add a tag').max(30),
  cover: z.string().trim().min(1, 'Add an image path or URL'),
  body: z.string().trim().min(20, 'Write the post').max(40000),
  published: z.literal('on').optional()
})

export async function savePostAction(id: string | null, _prev: FormState | undefined, formData: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = postSchema.safeParse(Object.fromEntries(formData))

  if (!parsed.success) return { error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }

  const d = parsed.data
  const all = await store.getPosts({ includeDrafts: true })

  if (all.some(p => p.slug === d.slug && p.id !== id)) return { error: 'Another post uses this address.', fieldErrors: { slug: 'Already in use' } }

  const now = new Date().toISOString()
  const existing = id ? all.find(p => p.id === id) : undefined
  const published = d.published === 'on'

  const post: Post = {
    id: existing?.id ?? randomUUID(),
    createdAt: existing?.createdAt ?? now,
    publishedAt: existing?.published ? existing.publishedAt : published ? now : (existing?.publishedAt ?? now),
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt,
    tag: d.tag,
    cover: d.cover,
    body: d.body,
    published
  }

  if (existing) await store.posts.update(post.id, post)
  else await store.posts.insert(post)

  revalidatePath('/', 'layout')
  redirect('/admin/blog')
}

export async function removePost(id: string) {
  await requireAdmin()
  await store.posts.remove(id)
  revalidatePath('/', 'layout')
}
