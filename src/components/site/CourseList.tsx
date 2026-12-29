import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import { courseLength, type Course } from '@/lib/types'

/** Course cards. Each shows what a buyer compares: length, level and the work they will finish with. */
export default function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {courses.map(c => (
        <li key={c.slug}>
          <Link
            href={`/courses/${c.slug}`}
            className='group border-line hover:border-ink hover:bg-ink focus-visible:bg-ink ease-quint flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300 hover:text-white focus-visible:text-white'
          >
            <p className='flex justify-between gap-4 text-sm font-medium'>
              <span>{courseLength(c)}</span>
              <span>{c.level}</span>
            </p>
            <h3 className='mt-5 text-[1.75rem] !leading-[1.08] 2xl:text-[2rem]'>{c.title}</h3>
            <div className='mt-auto pt-8'>
              <p className='text-ink-soft text-sm group-hover:text-white group-focus-visible:text-white'>You will make</p>
              <ul className='mt-2 grid gap-1 leading-snug'>
                {c.outcomes.slice(0, 2).map(o => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <p className='mt-6 flex items-center justify-between font-semibold'>
                View course
                <ArrowRightIcon className='ease-quint size-5 transition-transform duration-300 group-hover:translate-x-1' />
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
