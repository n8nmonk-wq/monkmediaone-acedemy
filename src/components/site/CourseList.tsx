import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import { courseLength, type Course } from '@/lib/types'

/** The catalog as a prospectus: one line per course, so all of them can be compared at a glance. */
export default function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className='border-ink border-t'>
      {courses.map(c => {
        const first = c.outcomes[0]

        return (
          <li key={c.slug} className='border-line border-b'>
            <Link
              href={`/courses/${c.slug}`}
              className='group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 lg:grid-cols-[1.15fr_1.35fr_11rem_7rem_2rem] lg:gap-x-10 lg:py-[1.15rem]'
            >
              <h3 className='ease-quint text-[1.5rem] transition-transform duration-300 group-hover:translate-x-2 sm:text-[1.75rem]'>{c.title}</h3>
              <p className='text-ink-soft col-start-1 leading-relaxed lg:col-start-2'>{first ? `You will make ${first[0].toLowerCase()}${first.slice(1)}` : c.summary}</p>
              <p className='col-start-1 font-medium lg:col-start-3'>
                {courseLength(c)}
                <span className='text-ink-soft font-normal lg:hidden'>, {c.level}</span>
              </p>
              <p className='text-ink-soft max-lg:hidden'>{c.level}</p>
              <ArrowRightIcon className='ease-quint size-5 self-center justify-self-end transition-transform duration-300 group-hover:translate-x-1 max-lg:col-start-2 max-lg:row-start-1' />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
