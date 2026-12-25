import Link from 'next/link'

import { ClipboardListIcon, InboxIcon, MailWarningIcon, UsersIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { enrolments as enrolmentStore, getCourses, getEnquiries, students as studentStore } from '@/lib/store'
import EnquiriesChart from '@/views/admin/enquiries-chart'
import { formatDate, statusStyles } from '@/views/admin/format'

export default async function AdminDashboard() {
  const [enquiries, courses, students, enrolments] = await Promise.all([
    getEnquiries(),
    getCourses({ includeDrafts: true }),
    studentStore.list(),
    enrolmentStore.list()
  ])

  const stats = [
    { icon: UsersIcon, label: 'Student accounts', value: students.length, href: '/admin/students' },
    { icon: ClipboardListIcon, label: 'New applications', value: enrolments.filter(e => e.status === 'requested').length, href: '/admin/applications' },
    { icon: InboxIcon, label: 'Total enquiries', value: enquiries.length, href: '/admin/enquiries' },
    { icon: MailWarningIcon, label: 'Enquiries waiting', value: enquiries.filter(e => e.status === 'new').length, href: '/admin/enquiries' }
  ]

  // Enquiries per day, last 14 days
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()

    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() - (13 - i))

    return d
  })

  const perDay = days.map(d => ({
    day: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    enquiries: enquiries.filter(e => new Date(e.createdAt).toDateString() === d.toDateString()).length
  }))

  const titleOf = (slug: string) => courses.find(c => c.slug === slug)?.title ?? slug

  const interestCounts = Object.entries(
    enquiries.reduce<Record<string, number>>((acc, e) => ((acc[e.interest] = (acc[e.interest] ?? 0) + 1), acc), {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>Dashboard</h1>
        <p className='text-muted-foreground'>What is coming in through the Academy website.</p>
      </div>

      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {stats.map(({ icon: Icon, label, value, href }) => (
          <Card key={label} className='hover:ring-primary/30 relative transition-shadow'>
            <Link href={href} className='absolute inset-0' aria-label={label} />
            <CardHeader className='flex items-center gap-3'>
              <div className='bg-primary/10 text-primary flex size-9 items-center justify-center rounded-md'>
                <Icon className='size-4.5' />
              </div>
              <span className='text-3xl font-semibold'>{value}</span>
            </CardHeader>
            <CardContent className='text-muted-foreground text-sm'>{label}</CardContent>
          </Card>
        ))}
      </div>

      <div className='grid gap-4 xl:grid-cols-3'>
        <Card className='xl:col-span-2'>
          <CardHeader>
            <CardTitle>Enquiries, last 14 days</CardTitle>
            <CardDescription>New form submissions per day</CardDescription>
          </CardHeader>
          <CardContent>
            <EnquiriesChart data={perDay} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Most asked about</CardTitle>
            <CardDescription>What people pick on the enquiry form</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-3'>
            {interestCounts.length === 0 && <p className='text-muted-foreground text-sm'>No enquiries yet.</p>}
            {interestCounts.map(([slug, count]) => (
              <div key={slug} className='flex items-center gap-3'>
                <span className='flex-1 truncate text-sm'>{titleOf(slug)}</span>
                <div className='bg-muted h-2 w-24 overflow-hidden rounded-full'>
                  <div
                    className='h-full rounded-full bg-[#fdbd4b]'
                    style={{ width: `${(count / interestCounts[0][1]) * 100}%` }}
                  />
                </div>
                <span className='w-6 text-right text-sm tabular-nums'>{count}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className='flex flex-row items-center justify-between'>
          <div>
            <CardTitle>Latest enquiries</CardTitle>
            <CardDescription>The five most recent</CardDescription>
          </div>
          <Link href='/admin/enquiries' className='text-primary text-sm hover:underline'>
            See all
          </Link>
        </CardHeader>
        <CardContent>
          {enquiries.length === 0 ? (
            <p className='text-muted-foreground text-sm'>
              Nothing yet. Enquiries from the website form will appear here.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Interested in</TableHead>
                  <TableHead className='max-md:hidden'>Stage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className='max-md:hidden'>Received</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {enquiries.slice(0, 5).map(e => (
                  <TableRow key={e.id}>
                    <TableCell className='font-medium'>{e.name}</TableCell>
                    <TableCell>{titleOf(e.interest)}</TableCell>
                    <TableCell className='max-md:hidden'>{e.stage ?? '—'}</TableCell>
                    <TableCell>
                      <Badge className={statusStyles[e.status]}>{e.status}</Badge>
                    </TableCell>
                    <TableCell className='text-muted-foreground max-md:hidden'>{formatDate(e.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
