'use client'

import { useMemo, useState } from 'react'

import Link from 'next/link'

import { CalendarCheckIcon } from 'lucide-react'

import { GOALS } from '@/components/site/goals'
import type { Course } from '@/lib/types'


const COLORS = ['bg-gold', 'bg-sapphire', 'bg-coral', 'bg-ink']

export default function PathPlanner({ courses }: { courses: Course[] }) {
  const [goalId, setGoalId] = useState<string>(GOALS[0].id)
  const [hours, setHours] = useState(8)
  const goal = GOALS.find(g => g.id === goalId) ?? GOALS[0]

  const plan = useMemo(() => {
    const legs = goal.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))
    const durations = legs.map(c => Math.max(1, Math.ceil((c.weeks * c.hoursPerWeek) / hours)))
    const starts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0))
    const totalWeeks = durations.reduce((a, b) => a + b, 0)

    const stages = legs.map((c, i) => ({
      course: c,
      from: starts[i] + 1,
      to: starts[i] + durations[i],
      hours: c.weeks * c.hoursPerWeek
    }))

    const finish = new Date()

    finish.setDate(finish.getDate() + totalWeeks * 7)

    return { stages, weeks: totalWeeks, hours: stages.reduce((n, s) => n + s.hours, 0), finish }
  }, [goal, hours, courses])

  return (
    <div className='grid gap-6 rounded-[2rem] border border-black/5 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-8 lg:grid-cols-[0.9fr_1.1fr]'>
      <div className='flex flex-col gap-6'>
        <div>
          <p className='text-ink-soft text-xs font-semibold tracking-[0.14em] uppercase'>Your goal</p>
          <div className='mt-3 flex flex-wrap gap-2' role='radiogroup' aria-label='Pick a goal'>
            {GOALS.map(g => (
              <button
                key={g.id}
                type='button'
                role='radio'
                aria-checked={g.id === goalId}
                onClick={() => setGoalId(g.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${g.id === goalId ? 'bg-ink border-ink text-white' : 'hover:border-ink border-black/10 bg-white'}`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <p className='text-ink-soft mt-3 text-sm'>{goal.blurb}</p>
        </div>

        <div>
          <div className='flex items-baseline justify-between'>
            <label htmlFor='hours' className='text-ink-soft text-xs font-semibold tracking-[0.14em] uppercase'>
              Hours free each week
            </label>
            <span className='font-display text-2xl font-bold tabular-nums'>{hours} hrs</span>
          </div>
          <input
            id='hours'
            type='range'
            min={3}
            max={20}
            value={hours}
            onChange={e => setHours(Number(e.target.value))}
            className='accent-gold mt-3 w-full'
          />
          <div className='text-ink-soft mt-1 flex justify-between text-xs'>
            <span>3</span>
            <span>20</span>
          </div>
        </div>

        <div className='bg-cream grid grid-cols-3 gap-3 rounded-2xl p-4 text-center'>
          <div>
            <div className='font-display text-2xl font-bold'>{plan.stages.length}</div>
            <div className='text-ink-soft text-xs'>courses</div>
          </div>
          <div>
            <div className='font-display text-2xl font-bold'>{plan.hours}</div>
            <div className='text-ink-soft text-xs'>hours</div>
          </div>
          <div>
            <div className='font-display text-2xl font-bold'>{plan.weeks}</div>
            <div className='text-ink-soft text-xs'>weeks</div>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <CalendarCheckIcon className='text-sapphire size-5' />
          <p className='text-sm'>
            Finish around{' '}
            <strong suppressHydrationWarning>
              {plan.finish.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </strong>
          </p>
        </div>
      </div>

      <div>
        <p className='text-ink-soft text-xs font-semibold tracking-[0.14em] uppercase'>The path, in order</p>
        <ol className='mt-3 flex flex-col gap-3'>
          {plan.stages.map((s, i) => (
            <li key={s.course.slug}>
              <Link href={`/courses/${s.course.slug}`} className='hover:border-ink flex items-center gap-3 rounded-2xl border border-black/5 p-3.5 transition-colors sm:gap-4 sm:p-4'>
                <span className={`${COLORS[i % COLORS.length]} grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${i === 0 ? 'text-ink' : 'text-white'}`}>
                  {i + 1}
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='block leading-snug font-semibold'>{s.course.title}</span>
                  <span className='text-ink-soft text-xs'>
                    {s.hours} hrs · {s.course.level}
                  </span>
                </span>
                <span className='text-ink-soft shrink-0 text-xs font-medium tabular-nums'>
                  {s.from === s.to ? `Wk ${s.from}` : `Wk ${s.from}–${s.to}`}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link
          href={`/enquire?path=${goal.id}`}
          className='bg-gold text-ink mt-5 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold transition-transform hover:-translate-y-0.5'
        >
          Ask us about this path
        </Link>
      </div>
    </div>
  )
}
