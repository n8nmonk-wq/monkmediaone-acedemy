'use client'

import { Fragment, useMemo, useState, useTransition } from 'react'

import { ChevronDownIcon, DownloadIcon, MailIcon, MessageCircleIcon, PhoneIcon, SearchIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { removeEnquiry, saveEnquiryNotes, setEnquiryStatus } from '@/lib/actions'
import { ENQUIRY_STATUSES, type Enquiry } from '@/lib/types'
import { cn } from '@/lib/utils'
import { formatDate, selectClass, statusStyles } from '@/views/admin/format'

type Props = { enquiries: Enquiry[]; titles: Record<string, string> }

function toCsv(rows: Enquiry[], titles: Record<string, string>) {
  const cols = ['createdAt', 'name', 'phone', 'email', 'stage', 'interest', 'status', 'message', 'notes'] as const
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`

  return [
    cols.join(','),
    ...rows.map(r => cols.map(c => esc(c === 'interest' ? (titles[r.interest] ?? r.interest) : r[c])).join(','))
  ].join('\n')
}

export default function EnquiriesTable({ enquiries, titles }: Props) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('all')
  const [open, setOpen] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()

    return enquiries.filter(
      e =>
        (status === 'all' || e.status === status) &&
        (!q || [e.name, e.phone, e.email, e.message, titles[e.interest]].some(v => v?.toLowerCase().includes(q)))
    )
  }, [enquiries, query, status, titles])

  const exportCsv = () => {
    const blob = new Blob([toCsv(rows, titles)], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')

    a.href = URL.createObjectURL(blob)
    a.download = `academy-enquiries-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <Card className='gap-0 p-0'>
      <div className='flex flex-wrap items-center gap-3 border-b p-4'>
        <div className='relative min-w-56 flex-1'>
          <SearchIcon className='text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2' />
          <Input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Search name, phone, course…'
            className='pl-8'
            aria-label='Search enquiries'
          />
        </div>
        <select className={selectClass} value={status} onChange={e => setStatus(e.target.value)} aria-label='Filter by status'>
          <option value='all'>All statuses</option>
          {ENQUIRY_STATUSES.map(s => (
            <option key={s} value={s}>
              {s[0].toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <Button variant='outline' onClick={exportCsv} disabled={rows.length === 0}>
          <DownloadIcon /> Export CSV
        </Button>
      </div>

      {rows.length === 0 ? (
        <p className='text-muted-foreground p-8 text-center text-sm'>
          {enquiries.length === 0 ? 'No enquiries yet. They will show up here as soon as someone uses the website form.' : 'No enquiries match these filters.'}
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='w-8' />
              <TableHead>Name</TableHead>
              <TableHead>Interested in</TableHead>
              <TableHead className='max-lg:hidden'>Stage</TableHead>
              <TableHead className='max-md:hidden'>Received</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(e => {
              const isOpen = open === e.id
              const wa = `https://wa.me/${e.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`

              return (
                <Fragment key={e.id}>
                  <TableRow className='cursor-pointer' onClick={() => setOpen(isOpen ? null : e.id)}>
                    <TableCell>
                      <ChevronDownIcon className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                    </TableCell>
                    <TableCell>
                      <div className='font-medium'>{e.name}</div>
                      <div className='text-muted-foreground text-xs'>{e.phone}</div>
                    </TableCell>
                    <TableCell>{titles[e.interest] ?? e.interest}</TableCell>
                    <TableCell className='max-lg:hidden'>{e.stage ?? '—'}</TableCell>
                    <TableCell className='text-muted-foreground max-md:hidden'>{formatDate(e.createdAt)}</TableCell>
                    <TableCell onClick={ev => ev.stopPropagation()}>
                      <select
                        aria-label={`Status for ${e.name}`}
                        className={cn(selectClass, 'h-8 border-0 font-medium capitalize', statusStyles[e.status])}
                        value={e.status}
                        disabled={pending}
                        onChange={ev => {
                          const next = ev.target.value

                          startTransition(async () => {
                            await setEnquiryStatus(e.id, next)
                            toast.success(`Marked ${e.name} as ${next}`)
                          })
                        }}
                      >
                        {ENQUIRY_STATUSES.map(s => (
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
                      <TableCell colSpan={5} className='py-4 whitespace-normal'>
                        <EnquiryDetail enquiry={e} whatsapp={wa} />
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
        Showing {rows.length} of {enquiries.length}
      </p>
    </Card>
  )
}

function EnquiryDetail({ enquiry: e, whatsapp }: { enquiry: Enquiry; whatsapp: string }) {
  const [notes, setNotes] = useState(e.notes ?? '')
  const [pending, startTransition] = useTransition()

  return (
    <div className='grid gap-4 md:grid-cols-2'>
      <div className='flex flex-col gap-3'>
        <div>
          <div className='text-muted-foreground text-xs font-medium uppercase'>Message</div>
          <p className='text-sm'>{e.message || '—'}</p>
        </div>
        <div className='flex flex-wrap gap-2'>
          <Button size='sm' variant='outline' render={<a href={`tel:${e.phone}`} />} nativeButton={false}>
            <PhoneIcon /> Call
          </Button>
          <Button size='sm' variant='outline' render={<a href={whatsapp} target='_blank' rel='noopener' />} nativeButton={false}>
            <MessageCircleIcon /> WhatsApp
          </Button>
          {e.email && (
            <Button size='sm' variant='outline' render={<a href={`mailto:${e.email}`} />} nativeButton={false}>
              <MailIcon /> {e.email}
            </Button>
          )}
        </div>
      </div>
      <div className='flex flex-col gap-2'>
        <label htmlFor={`notes-${e.id}`} className='text-muted-foreground text-xs font-medium uppercase'>
          Internal notes
        </label>
        <Textarea id={`notes-${e.id}`} value={notes} onChange={ev => setNotes(ev.target.value)} rows={3} placeholder='Called on Monday, wants the January batch…' />
        <div className='flex justify-between gap-2'>
          <Button
            size='sm'
            variant='destructive'
            disabled={pending}
            onClick={() => {
              if (!confirm(`Delete the enquiry from ${e.name}? This cannot be undone.`)) return
              startTransition(async () => {
                await removeEnquiry(e.id)
                toast.success('Enquiry deleted')
              })
            }}
          >
            <Trash2Icon /> Delete
          </Button>
          <Button
            size='sm'
            disabled={pending || notes === (e.notes ?? '')}
            onClick={() =>
              startTransition(async () => {
                await saveEnquiryNotes(e.id, notes)
                toast.success('Notes saved')
              })
            }
          >
            Save notes
          </Button>
        </div>
      </div>
    </div>
  )
}
