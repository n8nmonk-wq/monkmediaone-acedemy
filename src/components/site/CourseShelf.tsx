'use client'

import { useState } from 'react'

import Link from 'next/link'

import { ArrowRightIcon, ClockIcon } from 'lucide-react'

import Eyebrow from '@/components/site/Eyebrow'
import Slot, { type Tone } from '@/components/site/Slot'
import { CATEGORIES } from '@/lib/types'

export type ShelfCourse = { slug: string; title: string; summary: string; category: string; length: string }

const TONES: Tone[] = ['gold', 'blue', 'coral', 'sand']

const Go = () => (
  <span className='card-go bg-shade grid size-11 shrink-0 place-items-center rounded-full'>
    <ArrowRightIcon className='size-5' strokeWidth={1.75} aria-hidden='true' />
  </span>
)

export default function CourseShelf({ courses }: { courses: ShelfCourse[] }) {
  const [field, setField] = useState('All')
  const shown = courses.map((c, n) => ({ ...c, n })).filter(c => field === 'All' || c.category === field)

  return (
    <section id='courses' className='wrap band scroll-mt-10'>
      <div className='g12 items-end gap-y-8'>
        <div className='col-span-12 lg:col-span-7'>
          <Eyebrow>Courses</Eyebrow>
          <h2 className='t-title'>
            Choose what <b>you want to learn</b>
          </h2>
        </div>
        <div className='no-scrollbar bleed col-span-12 flex gap-x-6 overflow-x-auto sm:mx-0 sm:px-0 lg:col-span-5 lg:justify-end' role='group' aria-label='Show courses in'>
          {['All', ...CATEGORIES].map(c => (
            <button
              key={c}
              type='button'
              aria-pressed={field === c}
              onClick={() => setField(c)}
              className='text-ink-soft hover:text-ink aria-pressed:border-ink aria-pressed:text-ink shrink-0 border-b-2 border-transparent py-2 text-base font-medium transition-colors'
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className='g12 mt-10 gap-y-12 lg:mt-14 lg:gap-y-16'>
        {shown.map((c, i) => (
          <li key={`${field}-${c.slug}`} className='card-in col-span-12 sm:col-span-6 lg:col-span-4' style={{ animationDelay: `${i * 0.05}s` }}>
            <Link href={`/courses/${c.slug}`} className='card block'>
              <div className='relative aspect-[16/11] overflow-hidden rounded-2xl'>
                <Slot label='Course video' kind='video' tone={TONES[c.n % TONES.length]} crop={c.n} className='card-art' />
              </div>
              <div className='mt-5 flex items-start justify-between gap-5'>
                <div>
                  <h3 className='text-[1.375rem]'>{c.title}</h3>
                  <p className='text-ink-soft mt-2 max-w-sm text-base'>{c.summary}</p>
                  <p className='mt-3 flex items-center gap-2 text-base font-medium'>
                    <ClockIcon className='size-4' strokeWidth={1.75} aria-hidden='true' />
                    {c.length}
                  </p>
                </div>
                <Go />
              </div>
            </Link>
          </li>
        ))}
        <li className={`col-span-12 lg:col-span-4 ${shown.length % 2 ? 'sm:col-span-6' : ''}`}>
          <Link href='/enquire' className='card bg-ink relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-2xl p-7 text-white'>
            <h3 className='max-w-[14ch] text-[1.75rem] !leading-[1.2]'>Not sure where to start?</h3>
            <div className='flex items-end justify-between gap-5'>
              <p className='max-w-[24ch] text-base text-white/75'>Tell us what you want to do. We will suggest a course.</p>
              <span className='card-go text-ink grid size-11 shrink-0 place-items-center rounded-full bg-white'>
                <ArrowRightIcon className='size-5' strokeWidth={1.75} aria-hidden='true' />
              </span>
            </div>
          </Link>
        </li>
      </ul>
    </section>
  )
}
