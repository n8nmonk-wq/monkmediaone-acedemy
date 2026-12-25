'use client'

import { useEffect, useMemo, useState } from 'react'

import { SearchIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { CATEGORIES, LEVELS, type Course } from '@/lib/types'

const field =
  'bg-shade h-11 rounded-xl px-4 text-sm outline-none transition-[box-shadow,background-color] duration-200 focus:bg-white focus:ring-4 focus:ring-brand/20'

export default function Catalog({ courses }: { courses: Course[] }) {
  const [q, setQ] = useState('')

  // Read ?q= in the browser, so this page is served as a static file.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('q')

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (fromUrl) setQ(fromUrl)
  }, [])
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('Any level')

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase()

    return courses.filter(
      c =>
        (category === 'All' || c.category === category) &&
        (level === 'Any level' || c.level === level) &&
        (!query || [c.title, c.summary, c.category, ...c.modules].some(t => t.toLowerCase().includes(query)))
    )
  }, [courses, q, category, level])

  return (
    <div>
      <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-3'>
        <h1 className='text-[clamp(2.2rem,4vw,3.25rem)] lg:mr-auto'>Courses</h1>
        <div className='no-scrollbar bleed flex gap-2 overflow-x-auto sm:mx-0 sm:flex-wrap sm:px-0' role='group' aria-label='Filter by field'>
          {['All', ...CATEGORIES].map(c => {
            const on = category === c

            return (
              <button
                key={c}
                type='button'
                aria-pressed={on}
                onClick={() => setCategory(c)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm transition-[background-color,color,box-shadow] duration-200 ${
                  on ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink bg-white shadow-[inset_0_0_0_1px_var(--color-line)]'
                }`}
              >
                {c}
              </button>
            )
          })}
        </div>
        <div className='flex gap-2'>
          <select aria-label='Level' className={`${field} shrink-0`} value={level} onChange={e => setLevel(e.target.value)}>
            {['Any level', ...LEVELS].map(l => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <div className='relative min-w-0 flex-1'>
            <SearchIcon className='text-ink-faint pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2' />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder='Search courses' aria-label='Search courses' className={`${field} w-full pl-10 lg:w-64`} />
          </div>
        </div>
      </div>

      <p className='sr-only' aria-live='polite'>
        Showing {shown.length} of {courses.length} courses
      </p>

      {shown.length > 0 ? (
        <div className='mt-6 grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 xl:grid-cols-4'>
          {shown.map(c => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      ) : (
        <div className='bg-shade mt-6 rounded-2xl p-10'>
          <p className='font-medium'>No course matches that.</p>
          <button
            type='button'
            className='link mt-2 text-sm'
            onClick={() => {
              setQ('')
              setCategory('All')
              setLevel('Any level')
            }}
          >
            Show all courses
          </button>
        </div>
      )}
    </div>
  )
}
