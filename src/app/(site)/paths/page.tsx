import type { Metadata } from 'next'

import PathList from '@/components/site/PathList'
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
        title='Learning paths'
        lead='Choose the job you want. Each path lists the courses to take, in order, with the length of each one and the total.'
      />
      <div className='mt-14'>
        <PathList courses={courses} as='h2' />
      </div>
    </div>
  )
}
