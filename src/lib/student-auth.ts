import 'server-only'

import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

import { cookies } from 'next/headers'

import * as store from '@/lib/store'
import type { PublicStudent, Student } from '@/lib/types'

const COOKIE = 'mmo_student'
const MAX_AGE = 60 * 60 * 24 * 30 // a month
const scryptAsync = promisify(scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>

/* ---------- Passwords (scrypt, per-user salt) ---------- */
export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  const hash = await scryptAsync(password, salt, 64)

  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`
}

export async function verifyPassword(password: string, stored: string) {
  const [kind, salt, hash] = stored.split('$')

  if (kind !== 'scrypt' || !salt || !hash) return false
  const expected = Buffer.from(hash, 'base64')
  const actual = await scryptAsync(password, Buffer.from(salt, 'base64'), expected.length)

  return timingSafeEqual(actual, expected)
}

/* ---------- Session cookie: "<id>.<expires>.<hmac>" ---------- */
function sign(value: string) {
  const s = process.env.ADMIN_SESSION_SECRET

  if (!s && process.env.NODE_ENV === 'production') throw new Error('ADMIN_SESSION_SECRET is not set')

  // A separate prefix so a student cookie can never pass as an admin one.
  return createHmac('sha256', s ?? 'dev-only-secret-change-me')
    .update(`student:${value}`)
    .digest('hex')
}

export async function startStudentSession(id: string) {
  const payload = `${id}.${Date.now() + MAX_AGE * 1000}`

  ;(await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE
  })
}

export async function endStudentSession() {
  ;(await cookies()).delete(COOKIE)
}

export function toPublic({ id, createdAt, name, email, phone, stage }: Student): PublicStudent {
  return { id, createdAt, name, email, phone, stage }
}

/** The signed-in learner, or null. */
export async function currentStudent(): Promise<PublicStudent | null> {
  const raw = (await cookies()).get(COOKIE)?.value

  if (!raw) return null
  const i = raw.lastIndexOf('.')
  const payload = raw.slice(0, i)
  const sig = Buffer.from(raw.slice(i + 1))
  const good = Buffer.from(sign(payload))
  const [id, exp] = payload.split('.')

  if (sig.length !== good.length || !timingSafeEqual(sig, good) || !(Number(exp) > Date.now()) || !id) return null
  const student = await store.students.get(id)

  return student ? toPublic(student) : null
}
