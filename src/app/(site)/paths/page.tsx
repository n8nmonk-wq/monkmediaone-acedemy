import type { Metadata } from 'next'

import PathList from '@/components/site/PathList'
import { Line, PageTitle } from '@/components/site/Words'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Career paths',
  description: 'Pick a creative career goal and see which courses to take, in what order, and exactly how long each one runs.'
}

export default async function PathsPage() {
  const courses = await getCourses()

  return (
    <div className='wrap pt-10 sm:pt-16'>
      <PageTitle text='Pick a career. Follow its path.' className='max-w-[11em]'>
        Pick a career. Follow its <Line at={0.7}>path.</Line>
      </PageTitle>
      <div className='mt-16 lg:mt-24'>
        <PathList courses={courses} />
      </div>
    </div>
  )
}
