import type { Metadata } from 'next'

import PathPlanner from '@/components/site/PathPlanner'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Learning paths',
  description: 'Pick a creative career goal and see which courses to take, in what order, and exactly how long each one runs.'
}

export default async function PathsPage() {
  const courses = await getCourses()

  return (
    <div className='wrap pt-10 sm:pt-16'>
      <SectionHead
        as='h1'
        eyebrow='Learning paths'
        title={
          <>
            Name a goal. <span className='accent'>The courses line up.</span>
          </>
        }
        lead='Each path puts courses in the order they build on each other, with the length of every course and the total.'
      />
      <div data-reveal className='mt-14'>
        <PathPlanner courses={courses} />
      </div>
    </div>
  )
}
