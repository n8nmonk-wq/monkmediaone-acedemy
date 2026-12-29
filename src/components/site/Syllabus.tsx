'use client'

import { useState } from 'react'

import { PlusIcon } from 'lucide-react'

import { parseModule } from '@/lib/types'

/** Course syllabus: one row per module, topics inside. The first module starts open. */
export default function Syllabus({ modules, id = 'm' }: { modules: string[]; id?: string }) {
  const [open, setOpen] = useState<Set<number>>(new Set([0]))

  const toggle = (i: number) =>
    setOpen(prev => {
      const next = new Set(prev)

      if (!next.delete(i)) next.add(i)

      return next
    })

  return (
    <ol className='border-line divide-line divide-y overflow-hidden rounded-2xl border'>
      {modules.map(parseModule).map((m, i) => {
        const isOpen = open.has(i)

        return (
          <li key={m.title} data-open={isOpen}>
            <h3>
              <button
                type='button'
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => toggle(i)}
                className='hover:bg-shade flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-200 sm:gap-6 sm:px-6'
              >
                <span className='num text-ink-soft w-5 shrink-0 text-lg'>{i + 1}</span>
                <span className='grow text-base font-semibold sm:text-lg'>{m.title}</span>
                {m.topics.length > 0 && <span className='text-ink-soft shrink-0 text-sm font-normal max-sm:hidden'>{m.topics.length} topics</span>}
                <span className='acc-icon shrink-0'>
                  <PlusIcon className='size-5' />
                </span>
              </button>
            </h3>
            <div id={`${id}-${i}`} className='acc-body' inert={!isOpen}>
              <div>
                <ul className='text-ink-soft grid list-disc gap-1.5 pr-5 pb-5 pl-14 leading-relaxed sm:pl-[4.75rem]'>
                  {m.topics.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
