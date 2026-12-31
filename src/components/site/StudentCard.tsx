'use client'

import { useEffect, useState } from 'react'

import Mark from '@/components/site/Mark'

/** A student card that takes the name as it is typed into the form beside it. Nothing leaves the page. */
export default function StudentCard() {
  const [name, setName] = useState('')

  useEffect(() => {
    const onInput = (e: Event) => {
      const el = e.target as HTMLInputElement

      if (el.name === 'name') setName(el.value.slice(0, 40))
    }

    document.addEventListener('input', onInput)

    return () => document.removeEventListener('input', onInput)
  }, [])

  return (
    <div className='card-in bg-ink relative mt-12 aspect-[1.6] w-full max-w-[30rem] overflow-hidden rounded-3xl p-8 text-white max-lg:hidden' aria-hidden='true'>
      <Mark className='act absolute right-[-8%] bottom-[-14%] w-[62%]' />
      <p className='text-lg font-semibold'>Monk Academy</p>
      <p className='relative mt-8 text-[clamp(1.75rem,2.6vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.045em] break-words'>
        {name || 'Your name'}
        <i className='bg-gold tile-blink ml-1.5 inline-block h-[0.85em] w-1 align-[-0.08em]' />
      </p>
      <p className='mt-2 text-white/75'>Student</p>
    </div>
  )
}
