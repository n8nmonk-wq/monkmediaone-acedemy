import Link from 'next/link'

import { PlusIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { getCourses } from '@/lib/store'
import CoursesTable from '@/views/admin/courses-table'

export default async function CoursesAdminPage() {
  const courses = await getCourses({ includeDrafts: true })

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-semibold'>Courses</h1>
          <p className='text-muted-foreground'>What the public site lists. Drafts stay hidden until you publish them.</p>
        </div>
        <Button render={<Link href='/admin/courses/new' />} nativeButton={false}>
          <PlusIcon /> New course
        </Button>
      </div>
      <CoursesTable courses={courses} />
    </div>
  )
}
