import * as store from '@/lib/store'
import StudentsTable from '@/views/admin/students-table'

export default async function StudentsPage() {
  const [students, enrolments] = await Promise.all([store.students.list(), store.enrolments.list()])
  const count = new Map<string, number>()

  for (const e of enrolments) count.set(e.studentId, (count.get(e.studentId) ?? 0) + 1)

  // Never send password hashes to the browser.
  const rows = students.map(({ id, createdAt, name, email, phone, stage }) => ({ id, createdAt, name, email, phone, stage, applications: count.get(id) ?? 0 }))

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>Students</h1>
        <p className='text-muted-foreground'>Everyone with an Academy account.</p>
      </div>
      <StudentsTable students={rows} />
    </div>
  )
}
