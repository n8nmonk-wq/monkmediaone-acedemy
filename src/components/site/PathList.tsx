import Link from 'next/link'

import { GOALS } from '@/components/site/goals'
import { courseLength, type Course } from '@/lib/types'

/** Every career goal with its courses in order. Totals are the real course lengths added up. */
export default function PathList({ courses, as: Heading = 'h3' }: { courses: Course[]; as?: 'h2' | 'h3' }) {
  return (
    <div className='grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4'>
      {GOALS.map(g => {
        const steps = g.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

        return (
          <section key={g.id} className='border-ink flex flex-col border-t-2 pt-5'>
            <Heading className='text-xl font-semibold tracking-[-0.02em]'>{g.label}</Heading>
            <p className='mt-1 text-sm font-medium'>{steps.reduce((n, c) => n + c.weeks, 0)} weeks in total</p>
            <p className='text-ink-soft mt-3 text-sm leading-relaxed'>{g.blurb}</p>
            <ol className='mt-4 mb-5'>
              {steps.map((c, i) => (
                <li key={c.slug}>
                  <Link href={`/courses/${c.slug}`} className='border-line hover:text-brand-ink flex justify-between gap-4 border-b py-3 text-sm transition-colors duration-200'>
                    <span className='font-medium'>
                      {i + 1}. {c.title}
                    </span>
                    <span className='text-ink-soft shrink-0'>{courseLength(c)}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link href={`/enquire?path=${g.id}`} className='link mt-auto self-start text-sm'>
              Ask about this path
            </Link>
          </section>
        )
      })}
    </div>
  )
}
