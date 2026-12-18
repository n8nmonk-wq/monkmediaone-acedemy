import Image from 'next/image'
import Link from 'next/link'

import { ClockIcon } from 'lucide-react'

import { CATEGORY_STYLE } from '@/components/site/data'
import type { Course } from '@/lib/types'

export default function CourseCard({ course: c }: { course: Course }) {
  const style = CATEGORY_STYLE[c.category] ?? CATEGORY_STYLE.Video

  return (
    <Link
      href={`/courses/${c.slug}`}
      className='group flex w-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]'
    >
      <div className='relative aspect-[16/10] overflow-hidden bg-black/5'>
        <Image
          src={c.image}
          alt=''
          fill
          sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          className='object-cover transition-transform duration-500 group-hover:scale-105'
        />
        {c.badge && (
          <span className='bg-ink absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white'>{c.badge}</span>
        )}
      </div>
      <div className='flex flex-1 flex-col gap-3 p-5'>
        <div className='flex flex-wrap items-center gap-2 text-xs font-medium'>
          <span className={`rounded-full px-2.5 py-1 ${style.chip}`}>{c.category}</span>
          <span className='rounded-full border border-black/10 px-2.5 py-1'>{c.level}</span>
          <span className='text-ink-soft'>{c.format}</span>
        </div>
        <h3 className='text-xl leading-snug font-bold'>{c.title}</h3>
        <p className='text-ink-soft text-sm leading-relaxed'>{c.summary}</p>
        <div className='text-ink-soft mt-auto flex items-center gap-2 pt-2 text-sm'>
          <ClockIcon className='size-4' />
          {c.weeks === 1 ? '1 week' : `${c.weeks} weeks`} · {c.hoursPerWeek} hrs/week
        </div>
      </div>
    </Link>
  )
}
