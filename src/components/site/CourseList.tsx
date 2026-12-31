import type { CSSProperties } from 'react'

import Link from 'next/link'

import CourseWord from '@/components/site/CourseWord'
import { courseWord, type Course } from '@/lib/types'

/** The courses as a wall of words. Details are sent on request, so a tile only names the course. */
export default function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4'>
      {courses.map((c, i) => (
        <li key={c.slug} className='pop-in' style={{ animationDelay: `${i * 0.05}s` }}>
          <Link
            href={`/courses/${c.slug}`}
            className='tile flex h-full flex-col rounded-2xl px-5 pt-4 pb-5'
            style={{ '--n': i } as CSSProperties}
          >
            <CourseWord {...courseWord(c)} className='w-full' />
            <h3 className='text-lg sm:text-xl'>{c.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  )
}
