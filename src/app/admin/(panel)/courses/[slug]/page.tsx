import { notFound } from 'next/navigation'

import { getCourse } from '@/lib/store'
import CourseForm from '@/views/admin/course-form'

export default async function EditCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = await getCourse(slug, { includeDrafts: true })

  if (!course) notFound()

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-2xl font-semibold'>Edit “{course.title}”</h1>
      <CourseForm course={course} />
    </div>
  )
}
