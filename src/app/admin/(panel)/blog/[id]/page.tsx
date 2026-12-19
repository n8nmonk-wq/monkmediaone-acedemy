import { notFound } from 'next/navigation'

import * as store from '@/lib/store'
import PostForm from '@/views/admin/post-form'

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await store.posts.get((await params).id)

  if (!post) notFound()

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-2xl font-semibold'>Edit post</h1>
      <PostForm post={post} />
    </div>
  )
}
