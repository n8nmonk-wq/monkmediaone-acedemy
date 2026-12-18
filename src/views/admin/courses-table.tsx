'use client'

import { useTransition } from 'react'

import Link from 'next/link'

import { ExternalLinkIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { removeCourse, toggleCoursePublished } from '@/lib/actions'
import type { Course } from '@/lib/types'

export default function CoursesTable({ courses }: { courses: Course[] }) {
  const [pending, startTransition] = useTransition()

  return (
    <Card className='p-0'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Course</TableHead>
            <TableHead className='max-md:hidden'>Category</TableHead>
            <TableHead className='max-md:hidden'>Level</TableHead>
            <TableHead className='max-lg:hidden'>Length</TableHead>
            <TableHead>Published</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map(c => (
            <TableRow key={c.slug}>
              <TableCell>
                <div className='flex items-center gap-3'>
                  { }
                  <img src={c.image} alt='' className='size-10 rounded-md object-cover' />
                  <div>
                    <div className='font-medium'>{c.title}</div>
                    <div className='text-muted-foreground text-xs'>
                      {c.format}
                      {c.featured && ' · featured'}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className='max-md:hidden'>
                <Badge variant='outline'>{c.category}</Badge>
              </TableCell>
              <TableCell className='max-md:hidden'>{c.level}</TableCell>
              <TableCell className='max-lg:hidden'>
                {c.weeks} wk · {c.hoursPerWeek} h/wk
              </TableCell>
              <TableCell>
                <Switch
                  checked={c.published}
                  disabled={pending}
                  aria-label={`Publish ${c.title}`}
                  onCheckedChange={() =>
                    startTransition(async () => {
                      await toggleCoursePublished(c.slug)
                      toast.success(`${c.title} ${c.published ? 'moved to drafts' : 'published'}`)
                    })
                  }
                />
              </TableCell>
              <TableCell>
                <div className='flex justify-end gap-1'>
                  {c.published && (
                    <Button variant='ghost' size='icon-sm' render={<a href={`/courses/${c.slug}`} target='_blank' rel='noopener' aria-label='View on site' />} nativeButton={false}>
                      <ExternalLinkIcon />
                    </Button>
                  )}
                  <Button variant='ghost' size='icon-sm' render={<Link href={`/admin/courses/${c.slug}`} aria-label={`Edit ${c.title}`} />} nativeButton={false}>
                    <PencilIcon />
                  </Button>
                  <Button
                    variant='ghost'
                    size='icon-sm'
                    aria-label={`Delete ${c.title}`}
                    disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete “${c.title}”? This cannot be undone.`)) return
                      startTransition(async () => {
                        await removeCourse(c.slug)
                        toast.success('Course deleted')
                      })
                    }}
                  >
                    <Trash2Icon className='text-destructive' />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
