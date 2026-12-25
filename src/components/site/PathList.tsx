import type { CSSProperties } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { GOALS } from '@/components/site/goals'
import { courseLength, type Course } from '@/lib/types'

/** Every career goal as a picture timeline. All rows share one scale, so a longer path is visibly longer. */
export default function PathList({ courses, as: Heading = 'h3' }: { courses: Course[]; as?: 'h2' | 'h3' }) {
  const paths = GOALS.map(g => {
    const steps = g.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

    return { ...g, steps, total: steps.reduce((n, c) => n + c.weeks, 0) }
  })

  const longest = Math.max(...paths.map(p => p.total), 1)

  return (
    <div className='flex flex-col gap-14 lg:gap-12'>
      {paths.map(p => (
        <section key={p.id} className='grid gap-x-16 gap-y-5 lg:grid-cols-[1fr_3fr]'>
          <div>
            <Heading className='text-xl font-semibold tracking-[-0.02em] sm:text-2xl'>{p.label}</Heading>
            <p className='mt-1 font-medium'>{p.total} weeks in total</p>
            <Link href={`/enquire?path=${p.id}`} className='link mt-4 inline-block text-sm'>
              Ask about this path
            </Link>
          </div>
          <ol className='flex gap-1.5 max-lg:flex-col max-lg:gap-3'>
            {p.steps.map(c => (
              <li key={c.slug} className='min-w-0 lg:w-[var(--w)]' style={{ '--w': `${(c.weeks / longest) * 100}%` } as CSSProperties}>
                <Link href={`/courses/${c.slug}`} className='group block max-lg:flex max-lg:items-center max-lg:gap-4'>
                  <span className='bg-shade relative block h-16 w-24 shrink-0 overflow-hidden rounded-xl lg:h-36 lg:w-full'>
                    <Image src={c.image} alt='' fill sizes='(min-width: 1024px) 24vw, 96px' className='object-cover transition-[scale] duration-700 ease-quint group-hover:scale-[1.04]' />
                  </span>
                  <span className='block lg:mt-3 lg:pr-3'>
                    <span className='group-hover:text-brand-ink block text-sm font-semibold transition-colors duration-200'>{c.title}</span>
                    <span className='text-ink-soft block text-sm'>{courseLength(c)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
