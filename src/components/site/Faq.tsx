'use client'

import { useState } from 'react'

import { PlusIcon } from 'lucide-react'

import { FAQS } from '@/components/site/data'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className='divide-line border-line mx-auto max-w-3xl divide-y border-y'>
      {FAQS.map((f, i) => {
        const isOpen = open === i

        return (
          <div key={f.q} data-open={isOpen}>
            <h3>
              <button
                type='button'
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className='group flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium sm:text-lg'
              >
                <span className='flex items-baseline gap-4'>
                  <span className='label text-ink-faint'>{String(i + 1).padStart(2, '0')}</span>
                  <span className='group-hover:text-brand-ink transition-colors duration-200'>{f.q}</span>
                </span>
                <span className='acc-icon border-line grid size-9 shrink-0 place-items-center rounded-full border bg-white'>
                  <PlusIcon className='size-4' />
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} role='region' className='acc-body'>
              <div>
                <p className='text-ink-soft max-w-2xl pb-6 pl-10 leading-relaxed'>{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
