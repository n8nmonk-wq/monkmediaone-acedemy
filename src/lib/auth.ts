import 'server-only'

import { createHmac, timingSafeEqual } from 'node:crypto'

import { cookies } from 'next/headers'

export const SESSION_COOKIE = 'mmo_admin'
const MAX_AGE = 60 * 60 * 24 * 7 // 7 days

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET

  if (!s && process.env.NODE_ENV === 'production') throw new Error('ADMIN_SESSION_SECRET is not set')

  return s ?? 'dev-only-secret-change-me'
}

export function adminPassword() {
  const p = process.env.ADMIN_PASSWORD

  if (!p && process.env.NODE_ENV === 'production') throw new Error('ADMIN_PASSWORD is not set')

  return p ?? 'academy-admin'
}

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex')
}

export function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)

  return ab.length === bb.length && timingSafeEqual(ab, bb)
}

export async function createSession() {
  const expires = Date.now() + MAX_AGE * 1000
  const payload = `admin.${expires}`
  const jar = await cookies()

  jar.set(SESSION_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE
  })
}

export async function destroySession() {
  ;(await cookies()).delete(SESSION_COOKIE)
}

export async function isAdmin() {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value

  if (!raw) return false
  const i = raw.lastIndexOf('.')
  const payload = raw.slice(0, i)
  const sig = raw.slice(i + 1)
  const expires = Number(payload.split('.')[1])

  return safeEqual(sig, sign(payload)) && Number.isFinite(expires) && expires > Date.now()
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Not authorised')
}
