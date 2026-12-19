'use client'

import { useActionState, useEffect, useRef } from 'react'

import { CheckCircle2Icon } from 'lucide-react'

import { submitEnquiry } from '@/lib/actions'
import { LEARNER_STAGES } from '@/lib/types'

type Option = { value: string; label: string }

const input =
  'bg-shade w-full rounded-xl px-4 py-3 text-[0.95rem] outline-none transition-[box-shadow,background-color] duration-200 placeholder:text-ink-faint focus:bg-white focus:ring-4 focus:ring-brand/20 aria-[invalid=true]:bg-coral-tint aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-coral/40'

export default function EnquiryForm({ options }: { options: Option[] }) {
  const [state, action, pending] = useActionState(submitEnquiry, undefined)
  const interestRef = useRef<HTMLSelectElement>(null)

  // Preselect from the link that brought them here; read in the browser so the page stays static.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    const path = sp.get('path')
    const wanted = sp.get('course') ?? sp.get('interest') ?? (path ? `path-${path}` : null)

    if (wanted && interestRef.current && options.some(o => o.value === wanted)) interestRef.current.value = wanted
  }, [options])
  const err = (k: string) => state?.fieldErrors?.[k]
  const v = (k: string) => state?.values?.[k]

  if (state?.ok) {
    return (
      <div className='fade-up flex flex-col items-center gap-3 p-10 text-center'>
        <span className='bg-leaf-tint grid size-16 place-items-center rounded-full'>
          <CheckCircle2Icon className='text-leaf-ink size-8' />
        </span>
        <h3 className='mt-2 text-2xl font-medium'>Thanks, we have it.</h3>
        <p className='text-ink-soft max-w-sm'>Someone from the studio will call or WhatsApp you within one working day with batch dates and fees.</p>
      </div>
    )
  }

  const field = (name: string, label: string, el: React.ReactNode) => (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={`f-${name}`} className='text-ink-soft text-[0.8rem] font-medium'>
        {label}
      </label>
      {el}
      {err(name) && <p className='text-coral-ink text-xs'>{err(name)}</p>}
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
          <select ref={interestRef} id='f-interest' name='interest' defaultValue={v('interest') ?? 'not-sure'} className={input} aria-invalid={!!err('interest')}>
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
      {state?.error && <p className='text-coral-ink text-sm'>{state.error}</p>}
      <button
        type='submit'
        disabled={pending}
        className='btn btn-ink btn-lg mt-2 w-full disabled:opacity-60'
      >
        {pending ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className='text-ink-faint text-xs leading-relaxed'>We only use these details to reply to you. For learners under 18 we will also speak with a parent or guardian.</p>
    </form>
  )
}
