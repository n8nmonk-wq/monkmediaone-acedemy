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
    <div className='mx-auto max-w-7xl px-4 py-14 sm:px-6'>
      <SectionHead
        eyebrow='Course catalog'
        title='Every course ends with something you made'
        lead='Filter by field or level. Starter needs no experience; Builder assumes the basics; Pro is for people already doing paid work.'
      />
      <div className='mt-10'>
        <Catalog courses={courses} initialQuery={q ?? ''} />
      </div>
    </div>
  )
}
