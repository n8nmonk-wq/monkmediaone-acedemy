import * as store from '@/lib/store'
import ApplicationsTable, { type ApplicationRow } from '@/views/admin/applications-table'

export default async function ApplicationsPage() {
  const [enrolments, students, courses] = await Promise.all([store.enrolments.list(), store.students.list(), store.getCourses({ includeDrafts: true })])
  const byId = new Map(students.map(s => [s.id, s]))
  const titles = new Map(courses.map(c => [c.slug, c.title]))

  const rows: ApplicationRow[] = enrolments.map(e => {
    const s = byId.get(e.studentId)

    return {
      id: e.id,
      createdAt: e.createdAt,
      status: e.status,
      note: e.note,
      course: titles.get(e.courseSlug) ?? e.courseSlug,
      name: s?.name ?? 'Deleted account',
      email: s?.email ?? '',
      phone: s?.phone ?? '',
      stage: s?.stage ?? ''
    }
  })

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>Applications</h1>
        <p className='text-muted-foreground'>Students who pressed “Apply” on a course. Confirm a seat once dates and fees are agreed; they see the status in their account.</p>
      </div>
      <ApplicationsTable rows={rows} />
    </div>
  )
}
