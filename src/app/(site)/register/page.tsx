import type { Metadata } from 'next'

import { RegisterForm } from '@/components/site/AuthForms'
import AuthShell from '@/components/site/AuthShell'

export const metadata: Metadata = { title: 'Register', description: 'Create your Monk Media One Academy account.' }

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow='Register'
      title={
        <>
          Create your <span className='accent'>Academy account</span>
        </>
      }
      lead='One account for applying to courses, following your batch and keeping your work together. It takes a minute.'
    >
      <RegisterForm />
    </AuthShell>
  )
}
