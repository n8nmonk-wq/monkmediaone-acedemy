'use client'

import { useActionState } from 'react'

import { CheckCircle2Icon } from 'lucide-react'

import { submitEnquiry } from '@/lib/actions'
import { LEARNER_STAGES } from '@/lib/types'

type Option = { value: string; label: string }

const input =
  'w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/30 aria-[invalid=true]:border-coral'

export default function EnquiryForm({ options, defaultInterest }: { options: Option[]; defaultInterest?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, undefined)
  const err = (k: string) => state?.fieldErrors?.[k]
  const v = (k: string) => state?.values?.[k]

  if (state?.ok) {
    return (
      <div className='flex flex-col items-center gap-3 rounded-3xl bg-white p-10 text-center'>
        <CheckCircle2Icon className='text-sapphire size-12' />
        <h3 className='text-2xl font-bold'>Thanks, we have it.</h3>
        <p className='text-ink-soft max-w-sm'>Someone from the studio will call or WhatsApp you within one working day with batch dates and fees.</p>
      </div>
    )
  }

  const field = (name: string, label: string, el: React.ReactNode) => (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={`f-${name}`} className='text-sm font-medium'>
        {label}
      </label>
      {el}
      {err(name) && <p className='text-coral text-sm'>{err(name)}</p>}
    </div>
  )

  return (
    <form action={action} className='grid gap-4' noValidate>
      <div className='grid gap-4 sm:grid-cols-2'>
        {field('name', 'Your name', <input id='f-name' name='name' defaultValue={v('name')} autoComplete='name' required className={input} aria-invalid={!!err('name')} />)}
        {field(
          'phone',
          'Phone / WhatsApp',
          <input id='f-phone' name='phone' defaultValue={v('phone')} type='tel' autoComplete='tel' placeholder='+91' required className={input} aria-invalid={!!err('phone')} />
        )}
      </div>
      {field(
        'email',
        'Email (optional)',
        <input id='f-email' name='email' defaultValue={v('email')} type='email' autoComplete='email' className={input} aria-invalid={!!err('email')} />
      )}
      <div className='grid gap-4 sm:grid-cols-2'>
        {field(
          'stage',
          'Which fits you best?',
          <select id='f-stage' name='stage' required defaultValue={v('stage') ?? ''} className={input} aria-invalid={!!err('stage')}>
            <option value='' disabled>
              Select
            </option>
            {LEARNER_STAGES.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
        {field(
          'interest',
          'Interested in',
          <select id='f-interest' name='interest' defaultValue={v('interest') ?? defaultInterest ?? 'not-sure'} className={input} aria-invalid={!!err('interest')}>
            {options.map(o => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </div>
      {field(
        'message',
        'Anything we should know? (optional)',
        <textarea id='f-message' name='message' defaultValue={v('message')} rows={4} className={input} placeholder='What you have tried, what you want to make, questions…' />
      )}
      {/* Honeypot for bots */}
      <input type='text' name='website' tabIndex={-1} autoComplete='off' className='hidden' aria-hidden='true' />
      {state?.error && <p className='text-coral text-sm'>{state.error}</p>}
      <button
        type='submit'
        disabled={pending}
        className='bg-ink hover:bg-ink/85 h-13 rounded-full text-base font-semibold text-white transition-colors disabled:opacity-60'
      >
        {pending ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className='text-ink-soft text-xs'>We only use these details to reply to you. For learners under 18 we will also speak with a parent or guardian.</p>
    </form>
  )
}
