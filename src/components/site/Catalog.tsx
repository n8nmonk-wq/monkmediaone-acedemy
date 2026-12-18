'use client'

import { useMemo, useState } from 'react'

import { SearchIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { CATEGORIES, LEVELS, type Course } from '@/lib/types'

const selectCls = 'h-11 rounded-full border border-black/10 bg-white px-4 text-sm outline-none focus:border-gold focus:ring-4 focus:ring-gold/30'

export default function Catalog({ courses, initialQuery = '' }: { courses: Course[]; initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery)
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
      <div className='flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between'>
        {/* Desktop: pill row. Mobile: dropdown (no wrapped button rows). */}
        <div className='hidden flex-wrap gap-2 md:flex' role='group' aria-label='Filter by category'>
          {['All', ...CATEGORIES].map(c => (
            <button
              key={c}
              type='button'
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${category === c ? 'bg-ink border-ink text-white' : 'hover:border-ink border-black/10 bg-white'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className='flex flex-col gap-3 sm:flex-row'>
          <select aria-label='Category' className={`${selectCls} md:hidden`} value={category} onChange={e => setCategory(e.target.value)}>
            {['All', ...CATEGORIES].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select aria-label='Level' className={selectCls} value={level} onChange={e => setLevel(e.target.value)}>
            {['Any level', ...LEVELS].map(l => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <div className='relative'>
            <SearchIcon className='text-ink-soft absolute top-1/2 left-4 size-4 -translate-y-1/2' />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder='Search courses'
              aria-label='Search courses'
              className={`${selectCls} w-full pl-10 sm:w-64`}
            />
          </div>
        </div>
      </div>

      <p className='text-ink-soft mt-6 text-sm' aria-live='polite'>
        Showing {shown.length} of {courses.length} courses
      </p>

      {shown.length > 0 ? (
        <div className='mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {shown.map(c => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      ) : (
        <div className='mt-4 rounded-3xl border border-dashed border-black/15 p-12 text-center'>
          <p className='font-semibold'>Nothing matches yet.</p>
          <p className='text-ink-soft mt-1 text-sm'>Try another word, or ask us. New batches are added often.</p>
        </div>
      )}
    </div>
  )
}
