import CourseForm from '@/views/admin/course-form'

export default function NewCoursePage() {
  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-2xl font-semibold'>New course</h1>
      <CourseForm />
    </div>
  )
}
