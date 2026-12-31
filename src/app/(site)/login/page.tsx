import type { Metadata } from 'next'

import { LoginForm } from '@/components/site/AuthForms'
import AuthShell from '@/components/site/AuthShell'
import { Cut, PageTitle } from '@/components/site/Words'

export const metadata: Metadata = { title: 'Log in', description: 'Log in to your Monk Academy account.' }

export default function LoginPage() {
  return (
    <AuthShell
      title={
        <PageTitle text='Welcome back.' className='!text-[clamp(2.6rem,5vw,5.25rem)]'>
          Welcome <Cut at={0.6}>back.</Cut>
        </PageTitle>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
