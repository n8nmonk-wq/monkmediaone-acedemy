'use client'

import { useState, type ReactNode } from 'react'

import Link from 'next/link'

import BeatLesson from '@/components/site/lessons/BeatLesson'
import KerningLesson from '@/components/site/lessons/KerningLesson'
import type { LessonId as Id } from '@/components/site/lessons/lesson-for'
import LightLesson from '@/components/site/lessons/LightLesson'

const LESSONS = [
  { id: 'light', label: 'Light a product', slug: 'blender-ai', course: 'Blender + AI', View: LightLesson },
  { id: 'cut', label: 'Cut to the beat', slug: 'ai-video-editing', course: 'AI Video Editing', View: BeatLesson },
  { id: 'type', label: 'Space the letters', slug: 'design-brand-basics', course: 'Design & Brand Basics', View: KerningLesson }
] as const

const Panel = ({ children }: { children: ReactNode }) => <div className='bg-shade rounded-2xl p-4 sm:p-8 lg:min-h-[38rem] lg:[&>*]:min-h-[34rem]'>{children}</div>

/** One lesson on its own, for a course page. */
export function OneLesson({ id }: { id: Id }) {
  const { View } = LESSONS.find(l => l.id === id)!

  return (
    <Panel>
      <View />
    </Panel>
  )
}

/** Three short exercises a visitor can do before choosing a course. */
export default function TryLesson() {
  const [id, setId] = useState<Id>('light')
  const lesson = LESSONS.find(l => l.id === id)!

  return (
    <div>
      <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-5'>
        <div className='flex flex-wrap gap-x-7 gap-y-1' role='group' aria-label='Choose a lesson'>
          {LESSONS.map(l => (
            <button
              key={l.id}
              type='button'
              aria-pressed={l.id === id}
              onClick={() => setId(l.id)}
              className={`border-b-2 py-2 text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 sm:text-xl ${l.id === id ? 'border-ink' : 'text-ink-faint hover:text-ink border-transparent'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <p className='text-ink-soft'>
          From{' '}
          <Link href={`/courses/${lesson.slug}`} className='link'>
            {lesson.course}
          </Link>
        </p>
      </div>
      <div className='mt-6'>
        <Panel>
          <lesson.View key={id} />
        </Panel>
      </div>
    </div>
  )
}
