import Image from 'next/image'
import Link from 'next/link'

import { courseLength, type Course } from '@/lib/types'

type Props = { course: Course; poster?: boolean }

/**
 * Course card. The default is a picture with the text beside it, so the whole catalog fits one screen.
 * `poster` is the tall version for browsing: picture first, text underneath.
 */
export default function CourseCard({ course: c, poster = false }: Props) {
  return (
    <Link href={`/courses/${c.slug}`} className={`group flex w-full ${poster ? 'flex-col' : 'items-center gap-4 sm:gap-5'}`}>
      <div className={`bg-shade relative aspect-[4/5] shrink-0 overflow-hidden rounded-2xl ${poster ? 'w-full' : 'w-28 sm:w-[44%]'}`}>
        <Image
          src={c.image}
          alt=''
          fill
          loading={poster ? 'lazy' : 'eager'}
          sizes={poster ? '(min-width: 1024px) 23vw, 46vw' : '(min-width: 1280px) 11vw, (min-width: 640px) 22vw, 112px'}
          className='object-cover transition-[scale] duration-700 ease-quint group-hover:scale-[1.04]'
        />
      </div>
      <div className={`min-w-0 flex-1 ${poster ? 'pt-4' : ''}`}>
        <h3 className={`group-hover:text-brand-ink transition-colors duration-200 ${poster ? 'text-base sm:text-xl' : 'text-lg'}`}>{c.title}</h3>
        <p className={`text-ink-soft mt-2 text-sm leading-relaxed max-sm:hidden ${poster ? 'line-clamp-2' : 'line-clamp-3'}`}>{c.summary}</p>
        <p className='mt-2 text-sm font-medium'>
          {courseLength(c)}
          <span className='text-ink-soft block font-normal'>
            {c.level}
            {c.format === 'Workshop' && ' workshop'}, {c.hoursPerWeek} hrs/week
          </span>
        </p>
      </div>
    </Link>
  )
}
