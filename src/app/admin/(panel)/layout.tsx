import type { ReactNode } from 'react'

import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import AdminShell from '@/components/layout/AdminShell'
import { currentAdmin } from '@/lib/auth'

export const metadata: Metadata = { title: 'Admin · MMO Academy', robots: { index: false } }
export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const email = await currentAdmin()

  if (!email) redirect('/admin-login')

  return <AdminShell email={email}>{children}</AdminShell>
}
