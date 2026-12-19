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

/** The admin account comes from ADMIN_EMAIL + ADMIN_PASSWORD. Dev-only defaults apply when unset locally. */
export function adminAccount() {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD

  if ((!email || !password) && process.env.NODE_ENV === 'production') {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set')
  }

  return { email: (email ?? 'admin@monkmediaone.com').trim().toLowerCase(), password: password ?? 'academy-admin' }
}

export function checkCredentials(email: string, password: string) {
  const account = adminAccount()

  // Compare both, always, so a wrong email and a wrong password take the same time.
  const emailOk = safeEqual(email.trim().toLowerCase(), account.email)
  const passwordOk = safeEqual(password, account.password)

  return emailOk && passwordOk
}

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex')
}

export function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)

  return ab.length === bb.length && timingSafeEqual(ab, bb)
}

export async function createSession(email: string) {
  const expires = Date.now() + MAX_AGE * 1000
  const payload = `${Buffer.from(email).toString('base64url')}.${expires}`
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

/** The signed-in admin's email, or null. */
export async function currentAdmin() {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value

  if (!raw) return null
  const i = raw.lastIndexOf('.')
  const payload = raw.slice(0, i)
  const sig = raw.slice(i + 1)
  const [who, exp] = payload.split('.')
  const expires = Number(exp)

  if (!safeEqual(sig, sign(payload)) || !Number.isFinite(expires) || expires <= Date.now()) return null
  const email = Buffer.from(who ?? '', 'base64url').toString()

  // A session made for an earlier ADMIN_EMAIL stops working when the email changes.
  return email === adminAccount().email ? email : null
}

export async function isAdmin() {
  return (await currentAdmin()) !== null
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Not authorised')
}
