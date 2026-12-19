import Link from 'next/link'

import { PlusIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { getPosts } from '@/lib/store'
import PostsTable from '@/views/admin/posts-table'

export default async function BlogAdminPage() {
  const posts = await getPosts({ includeDrafts: true })

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-semibold'>Blog</h1>
          <p className='text-muted-foreground'>Posts on the public blog. Drafts stay hidden until you publish them.</p>
        </div>
        <Button render={<Link href='/admin/blog/new' />} nativeButton={false}>
          <PlusIcon /> New post
        </Button>
      </div>
      <PostsTable posts={posts} />
    </div>
  )
}
