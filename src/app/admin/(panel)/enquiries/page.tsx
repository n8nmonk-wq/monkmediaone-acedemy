import { getCourses, getEnquiries } from '@/lib/store'
import EnquiriesTable from '@/views/admin/enquiries-table'

export default async function EnquiriesPage() {
  const [enquiries, courses] = await Promise.all([getEnquiries(), getCourses({ includeDrafts: true })])
  const titles = Object.fromEntries(courses.map(c => [c.slug, c.title]))

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>Enquiries</h1>
        <p className='text-muted-foreground'>Everyone who filled in the form on the website. Update the status as you follow up.</p>
      </div>
      <EnquiriesTable enquiries={enquiries} titles={titles} />
    </div>
  )
}
