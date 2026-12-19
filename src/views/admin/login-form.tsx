'use client'

import { useActionState } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { login } from '@/lib/auth-actions'

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined)

  return (
    <form action={action}>
      <FieldGroup className='gap-4'>
        <Field className='gap-2'>
          <FieldLabel htmlFor='email'>Email</FieldLabel>
          <Input
            id='email'
            name='email'
            type='email'
            autoComplete='username'
            placeholder='you@monkmediaone.com'
            key={state?.email ?? ''}
            defaultValue={state?.email}
            required
            autoFocus
          />
        </Field>
        <Field className='gap-2'>
          <FieldLabel htmlFor='password'>Password</FieldLabel>
          <Input id='password' name='password' type='password' autoComplete='current-password' required />
          {state?.error && <FieldError>{state.error}</FieldError>}
        </Field>
        <Button type='submit' className='w-full' disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </FieldGroup>
    </form>
  )
}
