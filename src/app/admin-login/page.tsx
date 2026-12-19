import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import AuthBackgroundShape from '@/assets/svg/auth-background-shape'
import Logo from '@/components/shared/Logo'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { isAdmin } from '@/lib/auth'
import LoginForm from '@/views/admin/login-form'

export const metadata: Metadata = { title: 'Sign in · MMO Academy admin', robots: { index: false } }

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect('/admin')

  return (
    <div className='relative flex min-h-screen w-full flex-1 items-center justify-center overflow-x-hidden px-4 py-10'>
      <div className='absolute'>
        <AuthBackgroundShape />
      </div>
      <Card className='z-1 w-full gap-6 py-6 sm:max-w-md'>
        <CardHeader className='gap-6 px-6'>
          <Logo className='gap-3' />
          <div>
            <CardTitle className='mb-2 text-2xl font-semibold'>Academy admin</CardTitle>
            <CardDescription className='text-base'>Sign in to manage courses and enquiries.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className='px-6'>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  )
}
