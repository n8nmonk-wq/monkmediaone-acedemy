'use client'

import { useMemo, useState, useTransition } from 'react'

import { DownloadIcon, SearchIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { removeStudent } from '@/lib/actions'
import type { PublicStudent } from '@/lib/types'
import { formatDate } from '@/views/admin/format'

type Row = PublicStudent & { applications: number }

export default function StudentsTable({ students }: { students: Row[] }) {
  const [query, setQuery] = useState('')
  const [pending, startTransition] = useTransition()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()

    return students.filter(s => !q || [s.name, s.email, s.phone, s.stage].some(v => v.toLowerCase().includes(q)))
  }, [students, query])

  const exportCsv = () => {
    const cols = ['createdAt', 'name', 'email', 'phone', 'stage', 'applications'] as const
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const csv = [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n')
    const a = document.createElement('a')

    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `academy-students-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <Card className='gap-0 p-0'>
      <div className='flex flex-wrap items-center gap-3 border-b p-4'>
        <div className='relative min-w-56 flex-1'>
          <SearchIcon className='text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2' />
          <Input value={query} onChange={e => setQuery(e.target.value)} placeholder='Search name, email, phone…' className='pl-8' aria-label='Search students' />
        </div>
        <Button variant='outline' onClick={exportCsv} disabled={rows.length === 0}>
          <DownloadIcon /> Export CSV
        </Button>
      </div>
      {rows.length === 0 ? (
        <p className='text-muted-foreground p-8 text-center text-sm'>
          {students.length === 0 ? 'No students yet. Accounts appear here when someone registers on the website.' : 'Nothing matches this search.'}
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className='max-md:hidden'>Contact</TableHead>
              <TableHead className='max-lg:hidden'>Stage</TableHead>
              <TableHead>Applications</TableHead>
              <TableHead className='max-md:hidden'>Joined</TableHead>
              <TableHead className='w-10' />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(s => (
              <TableRow key={s.id}>
                <TableCell>
                  <div className='font-medium'>{s.name}</div>
                  <div className='text-muted-foreground text-xs md:hidden'>{s.email}</div>
                </TableCell>
                <TableCell className='max-md:hidden'>
                  <div>{s.email}</div>
                  <div className='text-muted-foreground text-xs'>{s.phone}</div>
                </TableCell>
                <TableCell className='max-lg:hidden'>{s.stage}</TableCell>
                <TableCell>{s.applications}</TableCell>
                <TableCell className='text-muted-foreground max-md:hidden'>{formatDate(s.createdAt)}</TableCell>
                <TableCell>
                  <Button
                    size='icon-sm'
                    variant='ghost'
                    aria-label={`Delete ${s.name}`}
                    disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete ${s.name}'s account and applications? This cannot be undone.`)) return
                      startTransition(async () => {
                        await removeStudent(s.id)
                        toast.success('Student deleted')
                      })
                    }}
                  >
                    <Trash2Icon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <p className='text-muted-foreground border-t px-4 py-3 text-sm'>
        Showing {rows.length} of {students.length}
      </p>
    </Card>
  )
}
