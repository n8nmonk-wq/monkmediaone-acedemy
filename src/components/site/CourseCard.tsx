import Link from 'next/link'

import { ArrowUpRightIcon } from 'lucide-react'

import { courseLength, type Course } from '@/lib/types'

/** Course card, text only. The whole catalog fits one desktop screen. */
export default function CourseCard({ course: c }: { course: Course }) {
  return (
    <Link
      href={`/courses/${c.slug}`}
      className='group bg-shade hover:bg-ink flex w-full flex-col rounded-2xl p-5 transition-colors duration-300 hover:text-white focus-visible:text-white focus-visible:bg-ink sm:min-h-72 sm:p-7'
    >
      <h3 className='flex items-start justify-between gap-3 text-[1.35rem] sm:text-[1.65rem]'>
        {c.title}
        <ArrowUpRightIcon className='ease-quint mt-1 size-5 shrink-0 opacity-40 transition-[translate,opacity] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100' />
      </h3>
      <p className='text-ink-soft mt-3 leading-relaxed transition-colors duration-300 group-hover:text-white/75 group-focus-visible:text-white/75'>
        {c.summary}
      </p>
      <p className='mt-auto pt-6 font-medium'>
        {courseLength(c)}
        <span className='text-ink-soft block text-sm font-normal transition-colors duration-300 group-hover:text-white/75 group-focus-visible:text-white/75'>
          {c.level}
          {c.format === 'Workshop' && ' workshop'}, {c.hoursPerWeek} hrs/week
        </span>
      </p>
    </Link>
  )
}
