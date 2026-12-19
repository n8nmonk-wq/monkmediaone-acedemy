import type { Metadata } from 'next'

import { LoginForm } from '@/components/site/AuthForms'
import AuthShell from '@/components/site/AuthShell'

export const metadata: Metadata = { title: 'Log in', description: 'Log in to your Monk Media One Academy account.' }

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow='Log in'
      title={
        <>
          Welcome <span className='accent'>back</span>
        </>
      }
      lead='Log in to see your courses, applications and batch details.'
    >
      <LoginForm />
    </AuthShell>
  )
}
