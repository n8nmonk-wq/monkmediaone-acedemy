'use server'

import { randomUUID } from 'node:crypto'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import { z } from 'zod'

import * as store from '@/lib/store'
import {
  currentStudent,
  endStudentSession,
  hashPassword,
  startStudentSession,
  verifyPassword
} from '@/lib/student-auth'
import { LEARNER_STAGES } from '@/lib/types'

export type AuthState = { error?: string; fieldErrors?: Record<string, string>; values?: Record<string, string>; ok?: string }

/** Non-secret cookie the header reads in the browser, so pages stay static and no request is needed. */
const WHO = 'mmo_who'

async function setWho(name: string) {
  ;(await cookies()).set(WHO, encodeURIComponent(name.split(' ')[0] ?? name), {
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30
  })
}

/** Only allow redirects back into this site. */
function safeNext(raw: FormDataEntryValue | null, fallback = '/account') {
  const next = typeof raw === 'string' ? raw : ''

  return next.startsWith('/') && !next.startsWith('//') ? next : fallback
}

function issues(err: z.ZodError) {
  const out: Record<string, string> = {}

  for (const i of err.issues) out[String(i.path[0])] ??= i.message

  return out
}

const pause = () => new Promise(r => setTimeout(r, 400))

/** Record an application once (a cancelled one can be made again). Returns false for an unknown course. */
async function apply(studentId: string, slug: string) {
  if (!(await store.getCourse(slug))) return false
  const mine = await store.enrolmentsFor(studentId)

  if (!mine.some(e => e.courseSlug === slug && e.status !== 'cancelled')) {
    await store.enrolments.insert({ id: randomUUID(), createdAt: new Date().toISOString(), studentId, courseSlug: slug, status: 'requested' })
  }

  return true
}

/** After signing up or in from an "Apply" click, finish the application and show it in the account. */
async function afterSignIn(studentId: string, formData: FormData) {
  const course = String(formData.get('course') ?? '')

  if (course && (await apply(studentId, course))) redirect(`/account?joined=${encodeURIComponent(course)}`)
  redirect(safeNext(formData.get('next')))
}

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Please add your name').max(80),
  email: z.string().trim().toLowerCase().email('That email does not look right').max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,16}$/, 'Please add a valid phone or WhatsApp number'),
  stage: z.enum(LEARNER_STAGES, { errorMap: () => ({ message: 'Pick the option closest to you' }) }),
  password: z.string().min(8, 'Use at least 8 characters').max(200)
})

export async function register(_prev: AuthState | undefined, formData: FormData): Promise<AuthState> {
  const raw = Object.fromEntries(formData)
  const parsed = registerSchema.safeParse(raw)
  const values = { name: String(raw.name ?? ''), email: String(raw.email ?? ''), phone: String(raw.phone ?? ''), stage: String(raw.stage ?? '') }

  if (!parsed.success) return { error: 'Please check the highlighted fields.', fieldErrors: issues(parsed.error), values }

  if (await store.findStudentByEmail(parsed.data.email)) {
    return { error: 'An account with this email already exists. Log in instead.', fieldErrors: { email: 'Already registered' }, values }
  }

  const { password, ...profile } = parsed.data
  const id = randomUUID()

  try {
    await store.students.insert({ id, createdAt: new Date().toISOString(), ...profile, passwordHash: await hashPassword(password) })
  } catch {
    return { error: 'An account with this email already exists. Log in instead.', values }
  }

  await startStudentSession(id)
  await setWho(profile.name)
  await afterSignIn(id, formData)

  return {}
}

export async function login(_prev: AuthState | undefined, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) return { error: 'Enter your email and password.', values: { email } }

  const student = await store.findStudentByEmail(email)

  if (!student || !(await verifyPassword(password, student.passwordHash))) {
    await pause()

    return { error: 'That email and password do not match.', values: { email } }
  }

  await startStudentSession(student.id)
  await setWho(student.name)
  await afterSignIn(student.id, formData)

  return {}
}

export async function logoutStudent() {
  await endStudentSession()
  ;(await cookies()).delete(WHO)
  redirect('/')
}

/** Ask to join a course. Sends visitors who are not signed in to register first. */
export async function enrol(formData: FormData) {
  const slug = String(formData.get('course') ?? '')
  const student = await currentStudent()

  if (!student) redirect(`/register?next=${encodeURIComponent(`/courses/${slug}`)}&course=${encodeURIComponent(slug)}`)

  if (!(await apply(student.id, slug))) redirect('/courses')

  redirect(`/account?joined=${encodeURIComponent(slug)}`)
}

const profileSchema = registerSchema.pick({ name: true, phone: true, stage: true })

export async function updateProfile(_prev: AuthState | undefined, formData: FormData): Promise<AuthState> {
  const student = await currentStudent()

  if (!student) redirect('/login')
  const parsed = profileSchema.safeParse(Object.fromEntries(formData))

  if (!parsed.success) return { error: 'Please check the highlighted fields.', fieldErrors: issues(parsed.error) }
  await store.students.update(student.id, parsed.data)
  await setWho(parsed.data.name)

  return { ok: 'Profile saved.' }
}

export async function changePassword(_prev: AuthState | undefined, formData: FormData): Promise<AuthState> {
  const me = await currentStudent()

  if (!me) redirect('/login')
  const current = String(formData.get('current') ?? '')
  const next = String(formData.get('next') ?? '')
  const record = await store.students.get(me.id)

  if (!record || !(await verifyPassword(current, record.passwordHash))) {
    await pause()

    return { error: 'Your current password is not right.', fieldErrors: { current: 'Not right' } }
  }

  if (next.length < 8) return { error: 'Use at least 8 characters.', fieldErrors: { next: 'Too short' } }
  await store.students.update(me.id, { passwordHash: await hashPassword(next) })

  return { ok: 'Password changed.' }
}
