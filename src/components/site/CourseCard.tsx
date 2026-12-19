import Image from 'next/image'
import Link from 'next/link'

import { ArrowUpRightIcon } from 'lucide-react'

import { CATEGORY_STYLE } from '@/components/site/data'
import type { Course } from '@/lib/types'

export default function CourseCard({ course: c }: { course: Course }) {
  const style = CATEGORY_STYLE[c.category] ?? CATEGORY_STYLE.Video

  return (
    <Link
      href={`/courses/${c.slug}`}
      className='group shadow-soft hover:shadow-soft-lg flex w-full flex-col rounded-3xl bg-white p-2 transition-[box-shadow,translate] duration-500 ease-(--ease-quint) hover:-translate-y-1'
    >
      <div className='bg-shade relative aspect-[4/3] overflow-hidden rounded-[1.1rem]'>
        <Image
          src={c.image}
          alt=''
          fill
          sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw'
          className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.04]'
        />
        {c.badge && <span className='chip absolute top-3 left-3 bg-white/95 font-semibold shadow-soft backdrop-blur'>{c.badge}</span>}
        <span className='absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full bg-white opacity-0 shadow-soft transition-all duration-500 ease-(--ease-quint) group-hover:translate-y-0 group-hover:opacity-100'>
          <ArrowUpRightIcon className='size-4' />
        </span>
      </div>
      <div className='flex flex-1 flex-col px-3 pt-4 pb-3'>
        <div className='flex items-center justify-between gap-2'>
          <span className={`chip ${style.chip}`}>{c.category}</span>
          <span className='text-ink-soft text-xs'>
            {c.level} · {c.format}
          </span>
        </div>
        <h3 className='mt-4 text-lg font-semibold'>{c.title}</h3>
        <p className='text-ink-soft mt-2 line-clamp-2 text-sm leading-relaxed'>{c.summary}</p>
        {/* mt-auto pins the footer down; the padding keeps it clear of the summary on the tallest card */}
        <div className='mt-auto pt-5'>
          <div className='border-line text-ink-soft flex items-center justify-between border-t pt-3.5 text-xs'>
            <span>{c.format === 'Studio internship' ? 'Length set with you' : c.weeks === 1 ? '1 week' : `${c.weeks} weeks`}</span>
            <span>{c.hoursPerWeek} hrs / week</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
