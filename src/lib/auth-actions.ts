'use server'

import { redirect } from 'next/navigation'

import { checkCredentials, createSession, destroySession } from '@/lib/auth'

export type LoginState = { error?: string; email?: string } | undefined

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) return { error: 'Enter your email and password.', email }

  if (!checkCredentials(email, password)) {
    // A short pause slows down password guessing.
    await new Promise(r => setTimeout(r, 600))

    return { error: 'That email and password do not match.', email }
  }

  await createSession(email.toLowerCase())
  redirect('/admin')
}

export async function logout() {
  await destroySession()
  redirect('/admin-login')
}
