'use client'

import { useTransition } from 'react'

import Link from 'next/link'

import { ExternalLinkIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { removePost } from '@/lib/actions'
import type { Post } from '@/lib/types'
import { formatDate } from '@/views/admin/format'

export default function PostsTable({ posts }: { posts: Post[] }) {
  const [pending, startTransition] = useTransition()

  if (posts.length === 0) return <Card className='text-muted-foreground p-8 text-center text-sm'>No posts yet.</Card>

  return (
    <Card className='gap-0 p-0'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead className='max-md:hidden'>Tag</TableHead>
            <TableHead className='max-md:hidden'>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className='w-28' />
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map(p => (
            <TableRow key={p.id}>
              <TableCell className='max-w-80 truncate font-medium'>{p.title}</TableCell>
              <TableCell className='max-md:hidden'>{p.tag}</TableCell>
              <TableCell className='text-muted-foreground max-md:hidden'>{formatDate(p.publishedAt)}</TableCell>
              <TableCell>
                <Badge variant={p.published ? 'default' : 'secondary'}>{p.published ? 'Published' : 'Draft'}</Badge>
              </TableCell>
              <TableCell>
                <div className='flex justify-end gap-1'>
                  {p.published && (
                    <Button size='icon-sm' variant='ghost' aria-label='View on site' render={<a href={`/blog/${p.slug}`} target='_blank' rel='noopener' />} nativeButton={false}>
                      <ExternalLinkIcon />
                    </Button>
                  )}
                  <Button size='icon-sm' variant='ghost' aria-label='Edit' render={<Link href={`/admin/blog/${p.id}`} />} nativeButton={false}>
                    <PencilIcon />
                  </Button>
                  <Button
                    size='icon-sm'
                    variant='ghost'
                    aria-label='Delete'
                    disabled={pending}
                    onClick={() => {
                      if (!confirm(`Delete “${p.title}”? This cannot be undone.`)) return
                      startTransition(async () => {
                        await removePost(p.id)
                        toast.success('Post deleted')
                      })
                    }}
                  >
                    <Trash2Icon />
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
