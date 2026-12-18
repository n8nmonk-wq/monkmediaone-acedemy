import type { Metadata } from 'next'

import PathPlanner from '@/components/site/PathPlanner'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Learning paths',
  description: 'Pick a creative career goal and the hours you can spare. We order the courses and estimate a finish date.'
}

export default async function PathsPage() {
  const courses = await getCourses()

  return (
    <div className='mx-auto max-w-7xl px-4 py-14 sm:px-6'>
      <SectionHead
        eyebrow='Learning paths'
        title='Name a goal. The courses line up.'
        lead='Each path puts courses in the order they build on each other. Move the slider to see how your week changes the finish date.'
      />
      <div className='mt-10'>
        <PathPlanner courses={courses} />
      </div>
    </div>
  )
}
