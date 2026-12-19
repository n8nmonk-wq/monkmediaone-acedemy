'use client'

import { useMemo, useState } from 'react'

import Link from 'next/link'

import { ArrowRightIcon, CalendarCheckIcon } from 'lucide-react'

import { GOALS } from '@/components/site/goals'
import type { Course } from '@/lib/types'

const DOTS = ['bg-gold', 'bg-brand', 'bg-coral', 'bg-ink']
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

/** Spread weekly hours across the week, weekends first, at most 4 per day. */
function spread(hours: number) {
  const order = [5, 6, 2, 0, 4, 1, 3]
  const days = Array(7).fill(0)
  let left = hours

  while (left > 0) {
    for (const d of order) {
      if (left <= 0) break

      if (days[d] < 4) {
        days[d]++
        left--
      }
    }
  }

  return days
}

export default function PathPlanner({ courses }: { courses: Course[] }) {
  const [goalId, setGoalId] = useState<string>(GOALS[0].id)
  const [hours, setHours] = useState(8)
  const goal = GOALS.find(g => g.id === goalId) ?? GOALS[0]

  const plan = useMemo(() => {
    const legs = goal.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))
    const durations = legs.map(c => Math.max(1, Math.ceil((c.weeks * c.hoursPerWeek) / hours)))
    const starts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0))
    const totalWeeks = durations.reduce((a, b) => a + b, 0)
    const stages = legs.map((c, i) => ({ course: c, from: starts[i] + 1, to: starts[i] + durations[i], hours: c.weeks * c.hoursPerWeek }))
    const finish = new Date()

    finish.setDate(finish.getDate() + totalWeeks * 7)

    return { stages, weeks: totalWeeks, hours: stages.reduce((n, s) => n + s.hours, 0), finish }
  }, [goal, hours, courses])

  const week = spread(hours)

  return (
    <div className='grid gap-4 lg:grid-cols-2'>
      {/* Inputs */}
      <div className='bg-shade flex flex-col gap-8 rounded-[1.75rem] p-6 sm:p-9'>
        <div>
          <p className='label text-ink-soft'>Your goal</p>
          <div className='mt-4 flex flex-wrap gap-2' role='radiogroup' aria-label='Pick a goal'>
            {GOALS.map(g => {
              const on = g.id === goalId

              return (
                <button
                  key={g.id}
                  type='button'
                  role='radio'
                  aria-checked={on}
                  onClick={() => setGoalId(g.id)}
                  className={`rounded-full px-4 py-2 text-sm transition-[background-color,color,box-shadow] duration-200 ${
                    on ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink bg-white shadow-soft'
                  }`}
                >
                  {g.label}
                </button>
              )
            })}
          </div>
          <p key={goal.id} className='fade-up text-ink-soft mt-4 text-sm'>
            {goal.blurb}
          </p>
        </div>

        <div>
          <div className='flex items-baseline justify-between'>
            <label htmlFor='hours' className='label text-ink-soft'>
              Hours free each week
            </label>
            <span className='text-3xl font-medium tracking-[-0.04em] tabular-nums'>
              {hours}
              <span className='text-ink-faint ml-1 text-base'>hrs</span>
            </span>
          </div>

          <div className='mt-5 grid grid-cols-7 gap-2' aria-hidden='true'>
            {week.map((h, i) => (
              <div key={i} className='flex flex-col items-center gap-2'>
                <div className='flex h-20 w-full flex-col-reverse gap-1 rounded-xl bg-white p-1 shadow-soft'>
                  {Array.from({ length: 4 }).map((_, j) => (
                    <span
                      key={j}
                      className={`h-full rounded-md transition-[background-color,scale] duration-300 ease-(--ease-quint) ${j < h ? 'bg-brand scale-100' : 'bg-shade scale-95'}`}
                    />
                  ))}
                </div>
                <span className='text-ink-faint text-[0.7rem]'>{DAYS[i]}</span>
              </div>
            ))}
          </div>

          <input id='hours' type='range' min={3} max={20} value={hours} onChange={e => setHours(Number(e.target.value))} className='range mt-6 w-full' />
          <div className='text-ink-faint mt-2 flex justify-between text-xs'>
            <span>3 hrs</span>
            <span>Drag to change your week</span>
            <span>20 hrs</span>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className='shadow-soft flex flex-col rounded-[1.75rem] bg-white p-6 sm:p-9'>
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <div>
            <p className='label text-ink-soft'>Finish around</p>
            <p className='mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl' suppressHydrationWarning>
              {plan.finish.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <CalendarCheckIcon className='text-brand size-7' />
        </div>

        <dl className='border-line mt-6 grid grid-cols-3 divide-x divide-[var(--color-line)] rounded-2xl border text-center'>
          {[
            [plan.stages.length, 'courses'],
            [plan.hours, 'hours'],
            [plan.weeks, 'weeks']
          ].map(([n, l]) => (
            <div key={l} className='py-4'>
              <dd className='text-2xl font-medium tracking-[-0.03em] tabular-nums'>{n}</dd>
              <dt className='text-ink-faint text-xs'>{l}</dt>
            </div>
          ))}
        </dl>

        <p className='label text-ink-soft mt-8'>The path, in order</p>
        <ol className='mt-3 flex flex-col'>
          {plan.stages.map((s, i) => (
            <li key={`${goal.id}-${s.course.slug}`} className='fade-up' style={{ '--d': `${i * 60}ms` } as React.CSSProperties}>
              <Link href={`/courses/${s.course.slug}`} className='group border-line flex items-center gap-4 border-b py-3.5 last:border-0'>
                <span className={`${DOTS[i % DOTS.length]} grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${i === 0 ? 'text-ink' : 'text-white'}`}>
                  {i + 1}
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='group-hover:text-brand-ink block text-sm font-medium transition-colors duration-200'>{s.course.title}</span>
                  <span className='text-ink-faint text-xs'>
                    {s.hours} hrs · {s.course.level}
                  </span>
                </span>
                <span className='text-ink-soft shrink-0 text-xs tabular-nums'>{s.from === s.to ? `Week ${s.from}` : `Weeks ${s.from}–${s.to}`}</span>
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
