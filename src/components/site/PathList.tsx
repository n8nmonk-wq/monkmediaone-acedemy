import type { CSSProperties } from 'react'

import Link from 'next/link'

import { courseTheme } from '@/components/site/course-theme'
import { GOALS } from '@/components/site/goals'
import { courseLength, type Course } from '@/lib/types'

/** Every career goal as a timeline. All rows share one scale, so a longer path is visibly longer. */
export default function PathList({ courses, as: Heading = 'h3' }: { courses: Course[]; as?: 'h2' | 'h3' }) {
  const paths = GOALS.map(g => {
    const steps = g.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

    return { ...g, steps, total: steps.reduce((n, c) => n + c.weeks, 0) }
  })

  const longest = Math.max(...paths.map(p => p.total), 1)

  return (
    <div className='flex flex-col gap-14 lg:gap-12'>
      {paths.map(p => (
        <section key={p.id} id={p.id} className='grid scroll-mt-28 gap-x-16 gap-y-5 lg:grid-cols-[1fr_3fr]'>
          <div>
            <Heading className='text-xl font-semibold tracking-[-0.02em] sm:text-2xl'>{p.label}</Heading>
            <p className='mt-1 font-medium'>{p.total} weeks in total</p>
            <Link href={`/enquire?path=${p.id}`} className='link mt-4 inline-block text-sm'>
              Ask about this path
            </Link>
          </div>
          <ol className='flex gap-1.5 max-lg:flex-col'>
            {p.steps.map((c, i) => (
              <li key={c.slug} className='min-w-0 lg:w-[var(--w)]' style={{ '--w': `${(c.weeks / longest) * 100}%` } as CSSProperties}>
                <Link
                  href={`/courses/${c.slug}`}
                  style={{ background: courseTheme(c).bg, color: courseTheme(c).fg }}
                  className='group flex h-full justify-between gap-4 rounded-xl p-4 lg:min-h-32 lg:flex-col lg:p-5'
                >
                  <span className='font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline'>
                    {i + 1}. {c.title}
                  </span>
                  <span className='shrink-0 text-sm'>{courseLength(c)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
