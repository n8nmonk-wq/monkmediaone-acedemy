'use client'

import { useState, type CSSProperties } from 'react'

import Link from 'next/link'

import { ArrowRightIcon, BoxIcon, ClapperboardIcon, LayoutGridIcon, MegaphoneIcon, PenToolIcon, type LucideIcon } from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import type { Motion } from '@/lib/types'

const ICON: Record<string, LucideIcon> = { editor: ClapperboardIcon, marketer: MegaphoneIcon, '3d': BoxIcon, designer: PenToolIcon }

export type HomeCourse = { slug: string; title: string; summary: string; length: string; word: string; motion: Motion }

export type Career = { id: string; label: string; weeks: number; slugs: string[] }

/** Every course on one wall. Picking a career leaves only its courses, in the order you take them. */
export default function CareerWall({ courses, careers }: { courses: HomeCourse[]; careers: Career[] }) {
  const [id, setId] = useState('')
  const career = careers.find(c => c.id === id)
  const shown = career ? career.slugs.flatMap(s => courses.find(c => c.slug === s) ?? []) : courses

  return (
    <section id='courses' className='wrap band scroll-mt-6'>
      <h2 className='t-title rise'>What do you want to become?</h2>
      <div className='no-scrollbar bleed mt-8 flex gap-2 overflow-x-auto sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-10' role='group' aria-label='Show courses for a career'>
        {[{ id: '', label: 'Show all courses' }, ...careers].map(c => {
          const Icon = ICON[c.id] ?? LayoutGridIcon

          return (
            <button
              key={c.id}
              type='button'
              aria-pressed={id === c.id}
              onClick={() => setId(c.id)}
              className='aria-pressed:bg-ink bg-shade hover:bg-line flex shrink-0 items-center gap-2.5 rounded-xl px-5 py-3.5 text-base font-medium transition-colors duration-300 aria-pressed:text-white'
            >
              <Icon className='size-5' strokeWidth={1.6} aria-hidden='true' />
              {c.label}
            </button>
          )
        })}
      </div>
      <p className='sr-only' aria-live='polite'>
        {career ? `${career.label}: ${shown.length} courses, ${career.weeks} weeks` : `${shown.length} courses`}
      </p>

      <ul className='mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:gap-4' style={{ '--cols': career ? shown.length + 1 : 4 } as CSSProperties}>
        {shown.map((c, i) => (
          <li key={`${id}-${c.slug}`} className='pop-in' style={{ animationDelay: `${i * 0.06}s` }}>
            <Link href={`/courses/${c.slug}`} className='tile group relative flex h-full flex-col rounded-2xl p-4 sm:p-6' style={{ '--n': i } as CSSProperties}>
              {career && <span className='num absolute top-3 left-4 text-lg sm:top-5 sm:left-6 font-semibold'>{i + 1}</span>}
              <CourseWord word={c.word} motion={c.motion} className={`w-full ${career ? 'mt-7' : ''}`} />
              <h3 className='mt-2 mb-3 text-[1.0625rem] !leading-tight sm:mt-3 sm:mb-0 sm:text-[1.375rem]'>{c.title}</h3>
              <p className='mt-2 mb-5 text-base opacity-70 max-sm:hidden'>{c.summary}</p>
              <p className='mt-auto flex items-center justify-between gap-2 font-medium max-sm:text-[0.95rem]'>
                {c.length}
                <ArrowRightIcon className='size-5 shrink-0 transition-transform duration-500 ease-(--spring) group-hover:translate-x-1' aria-hidden='true' />
              </p>
            </Link>
          </li>
        ))}
        {career && (
          <li key={id} className='pop-in' style={{ animationDelay: `${shown.length * 0.06}s` }}>
            <Link href={`/enquire?path=${career.id}`} className='tile group flex h-full min-h-48 flex-col justify-between rounded-2xl p-4 sm:p-6' data-tone='gold'>
              <span>
                <span className='block text-[clamp(2.75rem,4.4vw,4.75rem)] leading-none font-bold tracking-[-0.05em]'>{career.weeks}</span>
                <span className='mt-1 block text-lg font-semibold'>weeks in total</span>
              </span>
              <span className='flex items-center justify-between text-base font-medium'>
                Request details
                <ArrowRightIcon className='size-5 transition-transform duration-500 ease-(--spring) group-hover:translate-x-1' aria-hidden='true' />
              </span>
            </Link>
          </li>
        )}
      </ul>
    </section>
  )
}
