import Image from 'next/image'
import Link from 'next/link'

import { courseLength, type Course } from '@/lib/types'

/** Course card. On phones the image sits beside the text, so the whole catalog stays short. */
export default function CourseCard({ course: c }: { course: Course }) {
  return (
    <Link
      href={`/courses/${c.slug}`}
      className='group border-line hover:border-ink flex w-full overflow-hidden rounded-2xl border bg-white transition-colors duration-200 sm:flex-col'
    >
      <div className='bg-shade relative w-28 shrink-0 sm:aspect-[2/1] sm:w-full'>
        <Image src={c.image} alt='' fill sizes='(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 112px' className='object-cover' />
      </div>
      <div className='flex min-w-0 flex-1 flex-col p-4 sm:p-5'>
        <p className='text-ink-soft text-xs'>
          {c.category} · {c.level}
          {c.badge && <span className='text-brand-ink font-semibold'> · {c.badge}</span>}
        </p>
        <h3 className='group-hover:text-brand-ink mt-1 text-base transition-colors duration-200 sm:text-lg'>{c.title}</h3>
        <p className='text-ink-soft mt-2 line-clamp-3 text-sm leading-relaxed max-sm:hidden'>{c.summary}</p>
        <p className='mt-auto pt-2 text-sm font-medium sm:pt-4'>
          {courseLength(c)}
          <span className='text-ink-soft font-normal'>
            {' '}
            · {c.hoursPerWeek} hrs/week{c.format === 'Workshop' && ' · Workshop'}
          </span>
        </p>
      </div>
    </Link>
  )
}
