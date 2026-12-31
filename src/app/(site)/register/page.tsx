import type { Metadata } from 'next'

import { RegisterForm } from '@/components/site/AuthForms'
import AuthShell from '@/components/site/AuthShell'
import { Line, PageTitle } from '@/components/site/Words'

export const metadata: Metadata = { title: 'Register', description: 'Create your Monk Academy account.' }

export default function RegisterPage() {
  return (
    <AuthShell
      title={
        <PageTitle text='Create your Academy account.' className='!text-[clamp(2.6rem,5vw,5.25rem)]'>
          Create your Academy <Line at={0.7}>account.</Line>
        </PageTitle>
      }
    >
      <RegisterForm />
    </AuthShell>
  )
}
