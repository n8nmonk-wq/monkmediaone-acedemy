import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import CourseArt from '@/components/site/CourseArt'
import { courseTheme } from '@/components/site/course-theme'
import { courseLength, type Course } from '@/lib/types'

/** Course card: its cover, what you leave with, how long it takes. Two rows fit one desktop screen. */
export default function CourseCard({ course: c }: { course: Course }) {
  const { bg, fg } = courseTheme(c)
  const first = c.outcomes[0]

  return (
    <Link href={`/courses/${c.slug}`} className='group border-line hover:border-ink flex w-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-200'>
      <div className='overflow-hidden px-5 pt-4' style={{ background: bg, color: fg }}>
        <h3 className='text-[1.4rem]'>{c.title}</h3>
        <CourseArt course={c} className='ease-quint mx-auto mt-3 block w-full max-w-80 transition-transform duration-500 group-hover:-translate-y-1 xl:max-w-[17rem]' />
      </div>
      <div className='flex grow flex-col px-5 pt-4 pb-4'>
        <p className='font-medium'>{first ? `You will make ${first[0].toLowerCase()}${first.slice(1)}` : c.summary}</p>
        <p className='text-ink-soft mt-1 mb-3 text-sm'>
          {courseLength(c)}, {c.modules.length} modules, {c.level}
        </p>
        <p className='border-line mt-auto flex items-center justify-between border-t pt-3 text-sm font-semibold'>
          View course
          <ArrowRightIcon className='ease-quint size-4 transition-transform duration-300 group-hover:translate-x-1' />
        </p>
      </div>
    </Link>
  )
}
