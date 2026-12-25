'use client'

import { useState } from 'react'

import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import { GOALS } from '@/components/site/goals'
import type { Course } from '@/lib/types'

const TONES = ['bg-gold text-ink', 'bg-brand text-white', 'bg-coral text-white', 'bg-ink text-white']
const weeksText = (n: number) => `${n} ${n === 1 ? 'week' : 'weeks'}`

/** Pick a goal, see the courses in order. Durations are the real course lengths, taken one after another. */
export default function PathPlanner({ courses }: { courses: Course[] }) {
  const [goalId, setGoalId] = useState<string>(GOALS[0].id)
  const goal = GOALS.find(g => g.id === goalId) ?? GOALS[0]

  const legs = goal.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

  const stages = legs.map((course, i) => {
    const before = legs.slice(0, i).reduce((n, c) => n + c.weeks, 0)

    return { course, from: before + 1, to: before + course.weeks, hours: course.weeks * course.hoursPerWeek }
  })

  const weeks = legs.reduce((n, c) => n + c.weeks, 0)
  const hours = stages.reduce((n, s) => n + s.hours, 0)

  return (
    <div className='grid gap-4 lg:grid-cols-[0.8fr_1.2fr]'>
      {/* Goal */}
      <div className='bg-shade flex flex-col rounded-[1.75rem] p-6 sm:p-9'>
        <p className='label text-ink-soft'>Your goal</p>
        <div className='mt-4 grid gap-2' role='radiogroup' aria-label='Pick a goal'>
          {GOALS.map(g => {
            const on = g.id === goalId

            return (
              <button
                key={g.id}
                type='button'
                role='radio'
                aria-checked={on}
                onClick={() => setGoalId(g.id)}
                className={`flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-medium transition-[background-color,color,box-shadow] duration-200 ${
                  on ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink shadow-soft bg-white'
                }`}
              >
                {g.label}
                <ArrowRightIcon className={`size-4 shrink-0 transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-30'}`} />
              </button>
            )
          })}
        </div>
        <p key={goal.id} className='fade-up text-ink-soft mt-6 leading-relaxed'>
          {goal.blurb}
        </p>
      </div>

      {/* Course timeline */}
      <div className='shadow-soft flex flex-col rounded-[1.75rem] bg-white p-6 sm:p-9' aria-live='polite'>
        <div className='flex flex-wrap items-end justify-between gap-x-8 gap-y-3'>
          <div>
            <p className='label text-ink-soft'>Total duration</p>
            <p className='num mt-2 text-4xl leading-none sm:text-5xl'>{weeksText(weeks)}</p>
          </div>
          <p className='text-ink-soft text-sm'>
            {stages.length} courses · {hours} hours of learning
          </p>
        </div>

        {/* One bar, each course as wide as it is long */}
        <div className='mt-7 flex h-3 gap-1' aria-hidden='true'>
          {stages.map((s, i) => (
            <span key={s.course.slug} className={`${TONES[i % TONES.length]} rounded-full transition-[flex-grow] duration-500 ease-(--ease-quint)`} style={{ flexGrow: s.course.weeks, flexBasis: 0 }} />
          ))}
        </div>

        <ol className='mt-5 mb-7 flex flex-col'>
          {stages.map((s, i) => (
            <li key={`${goal.id}-${s.course.slug}`} className='fade-up' style={{ '--d': `${i * 60}ms` } as React.CSSProperties}>
              <Link href={`/courses/${s.course.slug}`} className='group border-line flex items-center gap-4 border-b py-4'>
                <span className={`${TONES[i % TONES.length]} num grid size-8 shrink-0 place-items-center rounded-full text-sm`}>{i + 1}</span>
                <span className='min-w-0 flex-1'>
                  <span className='group-hover:text-brand-ink block font-medium transition-colors duration-200'>{s.course.title}</span>
                  <span className='text-ink-soft text-xs'>
                    {s.course.level} · {s.course.hoursPerWeek} hrs / week
                  </span>
                </span>
                <span className='shrink-0 text-right'>
                  <span className='block text-sm font-semibold'>{weeksText(s.course.weeks)}</span>
                  <span className='text-ink-soft text-xs'>{s.from === s.to ? `Week ${s.from}` : `Weeks ${s.from}–${s.to}`}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link href={`/enquire?path=${goal.id}`} className='btn btn-ink btn-lg mt-auto w-full'>
          Ask us about this path <ArrowRightIcon className='nudge size-4' />
        </Link>
      </div>
    </div>
  )
}
