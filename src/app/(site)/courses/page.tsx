import type { Metadata } from 'next'

import Catalog from '@/components/site/Catalog'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Courses',
  description: 'AI video editing, product ad reels, Blender + AI, design and digital marketing courses at Monk Media One Academy.'
}

export default async function CoursesPage() {
  const courses = await getCourses()

  return (
    <div className='wrap pt-6 sm:pt-8'>
      <Catalog courses={courses} />
    </div>
  )
}
