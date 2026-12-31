'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import type { Motion } from '@/lib/types'

export type HomeCourse = { slug: string; title: string; summary: string; length: string; makes?: string; word: string; motion: Motion }

const BEAT = 4800

/** First screen: each course takes the stage in turn, and its word acts out what you learn. */
export default function CourseStage({ courses }: { courses: HomeCourse[] }) {
  const [on, setOn] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const run = auto && !held
  const course = courses[on]

  useEffect(() => {
    if (!run || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setOn(n => (n + 1) % courses.length), BEAT)

    return () => clearTimeout(t)
  }, [on, run, courses.length])

  const pick = (n: number) => {
    setAuto(false)
    setOn(n)
  }

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]

    if (!step) return
    e.preventDefault()
    const n = (on + step + courses.length) % courses.length

    pick(n)
    tabs.current[n]?.focus()
  }

  if (!course) return null

  return (
    <section className='grid lg:min-h-[min(calc(100svh-4.5rem),62rem)] lg:grid-cols-12'>
      <div className='flex flex-col justify-center px-[var(--gutter)] py-10 lg:col-span-5 lg:py-14'>
        <h1 className='text-[clamp(2.6rem,5.1vw,6.1rem)] !leading-[1.02] !font-semibold !tracking-[-0.045em] [word-spacing:0.07em]'>Learn video, design, 3D and marketing.</h1>
        <p className='text-ink-soft mt-6 max-w-md text-lg leading-relaxed sm:text-xl'>In person, inside a working studio in Ahmedabad.</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <Link href='#courses' className='btn btn-ink btn-lg'>
            Choose a course
          </Link>
          <Link href='/enquire' className='btn btn-ghost btn-lg'>
            Request details
          </Link>
        </div>
      </div>

      <div
        className='bg-shade flex min-w-0 flex-col lg:col-span-7'
        onPointerEnter={e => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <Link
          id='stage'
          role='tabpanel'
          aria-labelledby={`stage-${course.slug}`}
          href={`/courses/${course.slug}`}
          className='group flex flex-1 flex-col px-[var(--gutter)] pt-4 pb-6 lg:px-12 lg:pt-8 lg:pb-8'
        >
          <span key={course.slug} className='tile tile-loop grid flex-1 place-items-center overflow-hidden'>
            <CourseWord word={course.word} motion={course.motion} className='stage-in max-h-[60svh] w-full max-w-[56rem]' />
          </span>
          <span className='flex items-end justify-between gap-6'>
            <span key={course.slug} className='pop-in min-w-0'>
              <span className='block text-2xl font-semibold tracking-[-0.03em] sm:text-3xl'>{course.title}</span>
              <span className='text-ink-soft mt-1.5 block min-h-[3em] text-base max-[380px]:min-h-[4.5em] sm:text-lg xl:min-h-0'>
                {course.length}
                {course.makes && `. You make: ${course.makes.charAt(0).toLowerCase()}${course.makes.slice(1)}`}
              </span>
            </span>
            <span className='bg-ink grid size-13 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 ease-(--spring) group-hover:translate-x-1.5'>
              <ArrowRightIcon className='size-5' aria-hidden='true' />
            </span>
          </span>
        </Link>
        <div role='tablist' aria-label='Courses' onKeyDown={onKey} className='grid grid-cols-4 gap-x-2 px-[var(--gutter)] pb-5 lg:px-12 lg:pb-7 xl:grid-flow-col xl:[grid-auto-columns:minmax(0,1fr)] xl:[grid-template-columns:none]'>
          {courses.map((c, n) => (
            <button
              key={c.slug}
              ref={el => {
                tabs.current[n] = el
              }}
              type='button'
              role='tab'
              id={`stage-${c.slug}`}
              aria-label={c.title}
              aria-selected={n === on}
              aria-controls='stage'
              tabIndex={n === on ? 0 : -1}
              data-run={run}
              onClick={() => pick(n)}
              className='stage-tab text-ink-soft aria-selected:text-ink hover:text-ink relative truncate py-3 text-left text-[0.95rem] font-medium transition-colors'
            >
              <i aria-hidden='true' />
              {c.word}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
