'use client'

import { useState } from 'react'

import { PlusIcon } from 'lucide-react'

import { FAQS } from '@/components/site/data'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className='divide-line border-line divide-y border-y'>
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
                className='group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium sm:text-lg'
              >
                <span className='group-hover:text-brand-ink transition-colors duration-200'>{f.q}</span>
                <span className='acc-icon shrink-0'>
                  <PlusIcon className='size-5' />
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} role='region' className='acc-body'>
              <div>
                <p className='text-ink-soft max-w-2xl pb-6 leading-relaxed'>{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
