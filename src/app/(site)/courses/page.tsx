import type { Metadata } from 'next'
import Link from 'next/link'

import { ArrowUpRightIcon } from 'lucide-react'

import Catalog from '@/components/site/Catalog'
import { CATEGORY_STYLE } from '@/components/site/data'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'
import { courseLength } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Courses',
  description: 'AI video editing, product ad reels, Blender + AI, design and digital marketing courses at Monk Media One Academy.'
}

export default async function CoursesPage() {
  const courses = await getCourses()

  return (
    <div className='wrap pt-8 sm:pt-12'>
      <SectionHead
        as='h1'
        eyebrow='Course catalog'
        title={
          <>
            Every course ends with <span className='accent'>something you made</span>
          </>
        }
      />

      {/* Every course, one click away */}
      <nav aria-label='All courses' className='mt-8'>
        <ul className='grid grid-cols-1 gap-2 min-[22rem]:grid-cols-2 sm:gap-3 lg:grid-cols-4'>
          {courses.map(c => (
            <li key={c.slug} className='flex'>
              <Link
                href={`/courses/${c.slug}`}
                className='group shadow-soft hover:shadow-soft-lg flex w-full items-start justify-between gap-2 rounded-2xl bg-white p-3.5 transition-shadow duration-300 sm:p-5'
              >
                <span className='min-w-0'>
                  <span className='block text-sm leading-snug font-semibold sm:text-base'>{c.title}</span>
                  <span className='text-ink-soft mt-1.5 flex items-center gap-2 text-xs'>
                    <span className={`size-1.5 shrink-0 rounded-full ${CATEGORY_STYLE[c.category]?.dot}`} />
                    {courseLength(c)}
                  </span>
                </span>
                <ArrowUpRightIcon className='text-ink-faint group-hover:text-ink size-4 shrink-0 transition-colors duration-200 max-sm:hidden' />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className='mt-20'>
        <h2 className='text-[clamp(1.6rem,3vw,2.4rem)]'>
          Compare <span className='accent'>the details</span>
        </h2>
        <p className='text-ink-soft mt-3 mb-8 max-w-xl leading-relaxed'>
          Starter needs no experience. Builder assumes the basics. Pro is for people already doing paid work.
        </p>
        <Catalog courses={courses} />
      </section>
    </div>
  )
}
