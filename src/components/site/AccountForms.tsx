'use client'

import { useActionState } from 'react'

import { FormField, inputClass } from '@/components/site/form'
import { changePassword, updateProfile } from '@/lib/student-actions'
import { LEARNER_STAGES, type PublicStudent } from '@/lib/types'

export function ProfileForm({ student }: { student: PublicStudent }) {
  const [state, action, pending] = useActionState(updateProfile, undefined)
  const err = (k: string) => state?.fieldErrors?.[k]

  return (
    <form action={action} className='grid gap-4'>
      <FormField id='p-name' label='Full name' error={err('name')}>
        <input id='p-name' name='name' defaultValue={student.name} autoComplete='name' className={inputClass} aria-invalid={!!err('name')} />
      </FormField>
      <FormField id='p-email' label='Email' hint='Message us to change the email on your account.'>
        <input id='p-email' value={student.email} readOnly disabled className={`${inputClass} opacity-70`} />
      </FormField>
      <div className='grid gap-4 sm:grid-cols-2'>
        <FormField id='p-phone' label='Phone / WhatsApp' error={err('phone')}>
          <input id='p-phone' name='phone' defaultValue={student.phone} type='tel' autoComplete='tel' className={inputClass} aria-invalid={!!err('phone')} />
        </FormField>
        <FormField id='p-stage' label='Your background or goal' error={err('stage')}>
          <select id='p-stage' name='stage' defaultValue={student.stage} className={inputClass}>
            {LEARNER_STAGES.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>
      </div>
      <div className='flex items-center gap-4'>
        <button type='submit' disabled={pending} className='btn btn-ink disabled:opacity-60'>
          {pending ? 'Saving…' : 'Save profile'}
        </button>
        {state?.ok && <p className='text-leaf-ink text-sm'>{state.ok}</p>}
        {state?.error && <p className='text-coral-ink text-sm'>{state.error}</p>}
      </div>
    </form>
  )
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, undefined)
  const err = (k: string) => state?.fieldErrors?.[k]

  return (
    <form action={action} className='grid gap-4' key={state?.ok}>
      <div className='grid gap-4 sm:grid-cols-2'>
        <FormField id='pw-current' label='Current password' error={err('current')}>
          <input id='pw-current' name='current' type='password' autoComplete='current-password' className={inputClass} aria-invalid={!!err('current')} />
        </FormField>
        <FormField id='pw-next' label='New password' error={err('next')} hint='At least 8 characters.'>
          <input id='pw-next' name='next' type='password' autoComplete='new-password' className={inputClass} aria-invalid={!!err('next')} />
        </FormField>
      </div>
      <div className='flex items-center gap-4'>
        <button type='submit' disabled={pending} className='btn btn-ghost disabled:opacity-60'>
          {pending ? 'Changing…' : 'Change password'}
        </button>
        {state?.ok && <p className='text-leaf-ink text-sm'>{state.ok}</p>}
        {state?.error && !state.fieldErrors && <p className='text-coral-ink text-sm'>{state.error}</p>}
      </div>
    </form>
  )
}
