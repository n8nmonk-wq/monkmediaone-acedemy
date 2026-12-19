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
    <div className='mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16'>
      <SectionHead
        as='h1'
        eyebrow='Learning paths'
        title={
          <>
            Name a goal. <span className='accent'>The courses line up.</span>
          </>
        }
        lead='Each path puts courses in the order they build on each other. Move the slider to see how your week changes the finish date.'
      />
      <div data-reveal className='mt-14'>
        <PathPlanner courses={courses} />
      </div>
    </div>
  )
}
