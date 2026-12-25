'use client'

import { useActionState, useEffect, useState } from 'react'

import Link from 'next/link'

import { EyeIcon, EyeOffIcon } from 'lucide-react'

import { FormField, inputClass } from '@/components/site/form'
import { login, register } from '@/lib/student-actions'
import { LEARNER_STAGES } from '@/lib/types'

/** ?next= and ?course= (from an Apply click), read in the browser so these pages stay static. */
function useParams() {
  const [p, setP] = useState({ next: '', course: '' })

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setP({ next: sp.get('next') ?? '', course: sp.get('course') ?? '' })
  }, [])

  return p
}

function carry(path: string, { next, course }: { next: string; course: string }) {
  const sp = new URLSearchParams()

  if (next) sp.set('next', next)
  if (course) sp.set('course', course)

  return sp.size ? `${path}?${sp}` : path
}

function PasswordInput({ id, name, autoComplete, invalid }: { id: string; name: string; autoComplete: string; invalid?: boolean }) {
  const [show, setShow] = useState(false)

  return (
    <div className='relative'>
      <input
        id={id}
        name={name}
        type={show ? 'text' : 'password'}
        autoComplete={autoComplete}
        required
        className={`${inputClass} pr-12`}
        aria-invalid={invalid}
      />
      <button
        type='button'
        onClick={() => setShow(s => !s)}
        className='text-ink-faint hover:text-ink absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-lg transition-colors'
        aria-label={show ? 'Hide password' : 'Show password'}
      >
        {show ? <EyeOffIcon className='size-4' /> : <EyeIcon className='size-4' />}
      </button>
    </div>
  )
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, undefined)
  const params = useParams()
  const err = (k: string) => state?.fieldErrors?.[k]
  const v = (k: string) => state?.values?.[k]

  return (
    <form action={action} className='grid gap-4' noValidate>
      <input type='hidden' name='next' value={params.next} />
      <input type='hidden' name='course' value={params.course} />
      <FormField id='r-name' label='Full name' error={err('name')}>
        <input id='r-name' name='name' key={v('name')} defaultValue={v('name')} autoComplete='name' required className={inputClass} aria-invalid={!!err('name')} />
      </FormField>
      <FormField id='r-email' label='Email' error={err('email')}>
        <input id='r-email' name='email' key={v('email')} defaultValue={v('email')} type='email' autoComplete='email' required className={inputClass} aria-invalid={!!err('email')} />
      </FormField>
      <div className='grid gap-4 sm:grid-cols-2'>
        <FormField id='r-phone' label='Phone / WhatsApp' error={err('phone')}>
          <input id='r-phone' name='phone' key={v('phone')} defaultValue={v('phone')} type='tel' autoComplete='tel' placeholder='+91' required className={inputClass} aria-invalid={!!err('phone')} />
        </FormField>
        <FormField id='r-stage' label='Your background or goal' error={err('stage')}>
          <select id='r-stage' name='stage' key={v('stage')} defaultValue={v('stage') ?? ''} required className={inputClass} aria-invalid={!!err('stage')}>
            <option value='' disabled>
              Select an option
            </option>
            {LEARNER_STAGES.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>
      </div>
      <FormField id='r-password' label='Password' error={err('password')} hint='At least 8 characters.'>
        <PasswordInput id='r-password' name='password' autoComplete='new-password' invalid={!!err('password')} />
      </FormField>
      {state?.error && <p className='text-coral-ink text-sm'>{state.error}</p>}
      <button type='submit' disabled={pending} className='btn btn-ink btn-lg mt-2 w-full disabled:opacity-60'>
        {pending ? 'Creating your account…' : 'Create account'}
      </button>
      <p className='text-ink-faint text-xs leading-relaxed'>
        Under 18? Please register with a parent or guardian&apos;s knowledge. We will speak with them before you join a batch.
      </p>
      <p className='text-ink-soft border-line border-t pt-5 text-center text-sm'>
        Already have an account?{' '}
        <Link href={carry('/login', params)} className='text-ink font-semibold underline-offset-4 hover:underline'>
          Log in
        </Link>
      </p>
    </form>
  )
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined)
  const params = useParams()

  return (
    <form action={action} className='grid gap-4' noValidate>
      <input type='hidden' name='next' value={params.next} />
      <input type='hidden' name='course' value={params.course} />
      <FormField id='l-email' label='Email'>
        <input
          id='l-email'
          name='email'
          key={state?.values?.email}
          defaultValue={state?.values?.email}
          type='email'
          autoComplete='username'
          required
          autoFocus
          className={inputClass}
        />
      </FormField>
      <FormField id='l-password' label='Password'>
        <PasswordInput id='l-password' name='password' autoComplete='current-password' invalid={!!state?.error} />
      </FormField>
      {state?.error && <p className='text-coral-ink text-sm'>{state.error}</p>}
      <button type='submit' disabled={pending} className='btn btn-ink btn-lg mt-2 w-full disabled:opacity-60'>
        {pending ? 'Logging in…' : 'Log in'}
      </button>
      <p className='text-ink-faint text-xs'>Forgot your password? Message us on WhatsApp and we will reset it.</p>
      <p className='text-ink-soft border-line border-t pt-5 text-center text-sm'>
        New here?{' '}
        <Link href={carry('/register', params)} className='text-ink font-semibold underline-offset-4 hover:underline'>
          Create an account
        </Link>
      </p>
    </form>
  )
}
