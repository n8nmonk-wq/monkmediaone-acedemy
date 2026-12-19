'use client'

import { Fragment, useMemo, useState, useTransition } from 'react'

import { ChevronDownIcon, MailIcon, MessageCircleIcon, PhoneIcon, SearchIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { saveEnrolmentNote, setEnrolmentStatus } from '@/lib/actions'
import { ENROLMENT_STATUSES, type EnrolmentStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { formatDate, selectClass } from '@/views/admin/format'

export type ApplicationRow = {
  id: string
  createdAt: string
  status: EnrolmentStatus
  note?: string
  course: string
  name: string
  email: string
  phone: string
  stage: string
}

const styles: Record<EnrolmentStatus, string> = {
  requested: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-blue-100 text-blue-900',
  completed: 'bg-emerald-100 text-emerald-900',
  cancelled: 'bg-muted text-muted-foreground'
}

export default function ApplicationsTable({ rows: all }: { rows: ApplicationRow[] }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [open, setOpen] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()

    return all.filter(r => (status === 'all' || r.status === status) && (!q || [r.name, r.email, r.phone, r.course].some(v => v.toLowerCase().includes(q))))
  }, [all, query, status])

  return (
    <Card className='gap-0 p-0'>
      <div className='flex flex-wrap items-center gap-3 border-b p-4'>
        <div className='relative min-w-56 flex-1'>
          <SearchIcon className='text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2' />
          <Input value={query} onChange={e => setQuery(e.target.value)} placeholder='Search name, email, course…' className='pl-8' aria-label='Search applications' />
        </div>
        <select className={selectClass} value={status} onChange={e => setStatus(e.target.value)} aria-label='Filter by status'>
          <option value='all'>All statuses</option>
          {ENROLMENT_STATUSES.map(s => (
            <option key={s} value={s} className='capitalize'>
              {s}
            </option>
          ))}
        </select>
      </div>
      {rows.length === 0 ? (
        <p className='text-muted-foreground p-8 text-center text-sm'>
          {all.length === 0 ? 'No applications yet. They appear here when a signed-in student presses “Apply” on a course.' : 'Nothing matches these filters.'}
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='w-8' />
              <TableHead>Student</TableHead>
              <TableHead>Course</TableHead>
              <TableHead className='max-md:hidden'>Applied</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(r => {
              const isOpen = open === r.id
              const wa = `https://wa.me/${r.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`

              return (
                <Fragment key={r.id}>
                  <TableRow className='cursor-pointer' onClick={() => setOpen(isOpen ? null : r.id)}>
                    <TableCell>
                      <ChevronDownIcon className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                    </TableCell>
                    <TableCell>
                      <div className='font-medium'>{r.name}</div>
                      <div className='text-muted-foreground text-xs'>{r.stage}</div>
                    </TableCell>
                    <TableCell>{r.course}</TableCell>
                    <TableCell className='text-muted-foreground max-md:hidden'>{formatDate(r.createdAt)}</TableCell>
                    <TableCell onClick={ev => ev.stopPropagation()}>
                      <select
                        aria-label={`Status for ${r.name}`}
                        className={cn(selectClass, 'h-8 border-0 font-medium capitalize', styles[r.status])}
                        value={r.status}
                        disabled={pending}
                        onChange={ev => {
                          const next = ev.target.value

                          startTransition(async () => {
                            await setEnrolmentStatus(r.id, next)
                            toast.success(`${r.name}: ${next}`)
                          })
                        }}
                      >
                        {ENROLMENT_STATUSES.map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                  </TableRow>
                  {isOpen && (
                    <TableRow className='bg-muted/30 hover:bg-muted/30'>
                      <TableCell />
                      <TableCell colSpan={4} className='py-4 whitespace-normal'>
                        <Detail row={r} whatsapp={wa} />
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              )
            })}
          </TableBody>
        </Table>
      )}
      <p className='text-muted-foreground border-t px-4 py-3 text-sm'>
        Showing {rows.length} of {all.length}
      </p>
    </Card>
  )
}

function Detail({ row: r, whatsapp }: { row: ApplicationRow; whatsapp: string }) {
  const [note, setNote] = useState(r.note ?? '')
  const [pending, startTransition] = useTransition()

  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <div className='flex flex-wrap content-start gap-2'>
        <Button size='sm' variant='outline' render={<a href={`tel:${r.phone}`} />} nativeButton={false}>
          <PhoneIcon /> {r.phone}
        </Button>
        <Button size='sm' variant='outline' render={<a href={whatsapp} target='_blank' rel='noopener' />} nativeButton={false}>
          <MessageCircleIcon /> WhatsApp
        </Button>
        <Button size='sm' variant='outline' render={<a href={`mailto:${r.email}`} />} nativeButton={false}>
          <MailIcon /> {r.email}
        </Button>
      </div>
      <div className='flex flex-col gap-2'>
        <label htmlFor={`note-${r.id}`} className='text-muted-foreground text-xs font-medium uppercase'>
          Internal notes
        </label>
        <Textarea id={`note-${r.id}`} value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder='Batch, fees shared, follow-up date…' />
        <Button
          size='sm'
          className='self-end'
          disabled={pending || note === (r.note ?? '')}
          onClick={() =>
            startTransition(async () => {
              await saveEnrolmentNote(r.id, note)
              toast.success('Notes saved')
            })
          }
        >
          Save notes
        </Button>
      </div>
    </div>
  )
}
