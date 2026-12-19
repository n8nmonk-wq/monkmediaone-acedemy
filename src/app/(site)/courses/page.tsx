import type { Metadata } from 'next'

import Catalog from '@/components/site/Catalog'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Courses',
  description: 'AI video editing, product ad reels, Blender + AI, design and content creation courses at Monk Media One Academy.'
}

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ q }, courses] = await Promise.all([searchParams, getCourses()])

  return (
    <div className='mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16'>
      <SectionHead
        as='h1'
        eyebrow='Course catalog'
        title={
          <>
            Every course ends with <span className='accent'>something you made</span>
          </>
        }
        lead='Starter needs no experience. Builder assumes the basics. Pro is for people already doing paid work.'
      />
      <div className='mt-14'>
        <Catalog courses={courses} initialQuery={q ?? ''} />
      </div>
    </div>
  )
}
