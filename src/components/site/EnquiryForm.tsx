'use client'

import { useActionState, useEffect, useState } from 'react'

import { SendIcon } from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import { PlaneArt } from '@/components/site/HeroArt'

import { submitEnquiry } from '@/lib/actions'
import type { Motion } from '@/lib/types'

export type Option = { value: string; label: string; word: string; motion: Motion }

const input =
  'bg-shade w-full rounded-xl px-4 py-3 text-[0.95rem] outline-none transition-[box-shadow,background-color] duration-200 placeholder:text-ink-faint focus:bg-white focus:ring-4 focus:ring-brand/20 aria-[invalid=true]:bg-coral-tint aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-coral/40'

export default function EnquiryForm({ options }: { options: Option[] }) {
  const [state, action, pending] = useActionState(submitEnquiry, undefined)
  const [picked, setPicked] = useState('not-sure')

  // Preselect from the link that brought them here; read in the browser so the page stays static.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    const path = sp.get('path')
    const wanted = sp.get('course') ?? sp.get('interest') ?? (path ? `path-${path}` : null)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted && options.some(o => o.value === wanted)) setPicked(wanted)
  }, [options])

  const choice = options.find(o => o.value === picked)
  const err = (k: string) => state?.fieldErrors?.[k]
  const v = (k: string) => state?.values?.[k]

  if (state?.ok) {
    return (
      <div className='flex flex-col items-center gap-3 p-10 text-center'>
        <div className='act'>
          <PlaneArt className='w-40' />
        </div>
        <h3 className='mt-4 text-3xl'>Thanks, we have it.</h3>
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
    <form action={action} noValidate>
      {choice && (
        <div className='tile tile-loop grid h-44 place-items-center overflow-hidden sm:h-60' aria-hidden='true'>
          <div key={choice.value} className='pop-in h-full py-2 sm:py-4'>
            <CourseWord word={choice.word} motion={choice.motion} className='h-full' />
          </div>
        </div>
      )}
      <div className='grid grid-cols-1 gap-4 p-5 sm:p-10'>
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
      {field(
        'interest',
        'Interested in',
        <select id='f-interest' name='interest' value={picked} onChange={e => setPicked(e.target.value)} className={input} aria-invalid={!!err('interest')}>
          {options.map(o => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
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
        <SendIcon className='send size-4' data-off={pending} aria-hidden='true' />
      </button>
      <p className='text-ink-faint text-xs leading-relaxed'>We only use these details to reply to you. For learners under 18 we will also speak with a parent or guardian.</p>
      </div>
    </form>
  )
}
