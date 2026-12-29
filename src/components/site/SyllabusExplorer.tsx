'use client'

import { useState } from 'react'

import Link from 'next/link'

import { courseTheme } from '@/components/site/course-theme'
import Syllabus from '@/components/site/Syllabus'
import { courseLength, type Course } from '@/lib/types'

/** Read any course's syllabus without leaving the page. */
export default function SyllabusExplorer({ courses }: { courses: Course[] }) {
  const [slug, setSlug] = useState(courses[1]?.slug ?? courses[0]?.slug)
  const c = courses.find(x => x.slug === slug)

  if (!c) return null

  return (
    <div className='grid gap-6 lg:grid-cols-[1fr_2.4fr] lg:gap-12'>
      <div className='no-scrollbar bleed flex gap-2 overflow-x-auto lg:mx-0 lg:flex-col lg:gap-1 lg:px-0' role='group' aria-label='Choose a course'>
        {courses.map(x => {
          const on = x.slug === slug
          const { bg, fg } = courseTheme(x)

          return (
            <button
              key={x.slug}
              type='button'
              aria-pressed={on}
              onClick={() => setSlug(x.slug)}
              style={on ? { background: bg, color: fg } : undefined}
              className={`shrink-0 rounded-xl px-4 py-3 text-left font-medium transition-colors duration-200 lg:text-lg ${on ? '' : 'bg-shade lg:hover:bg-shade lg:bg-transparent'}`}
            >
              {x.title}
            </button>
          )
        })}
      </div>
      <div className='min-w-0'>
        <Syllabus key={c.slug} id={`x-${c.slug}`} modules={c.modules} />
        <div className='mt-5 flex flex-wrap items-center justify-between gap-4'>
          <p className='text-ink-soft'>
            {courseLength(c)}, {c.hoursPerWeek} hours a week, {c.level}
          </p>
          <Link href={`/courses/${c.slug}`} className='btn btn-ink'>
            View {c.title}
          </Link>
        </div>
      </div>
    </div>
  )
}
