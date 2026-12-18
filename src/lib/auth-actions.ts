'use server'

import { redirect } from 'next/navigation'

import { adminPassword, createSession, destroySession, safeEqual } from '@/lib/auth'

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const password = String(formData.get('password') ?? '')

  if (!safeEqual(password, adminPassword())) return { error: 'That password is not right.' }
  await createSession()
  redirect('/admin')
}

export async function logout() {
  await destroySession()
  redirect('/admin-login')
}
