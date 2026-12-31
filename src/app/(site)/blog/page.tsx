import type { Metadata } from 'next'

import PostCard from '@/components/site/PostCard'
import { PageTitle, Typed } from '@/components/site/Words'
import { getPosts } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides on video editing, 3D, design, AI tools and creative careers from the Monk Media One studio.'
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className='wrap pt-10 sm:pt-16'>
      <PageTitle text='Notes from the studio floor.' className='max-w-[9em]'>
        <Typed at={0.4}>Notes from the studio floor.</Typed>
      </PageTitle>
      {posts.length === 0 ? (
        <p className='text-ink-soft mt-14'>The first posts are on their way.</p>
      ) : (
        <div className='mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-6'>
          {posts.map((p, i) => (
            <div key={p.id} className='pop-in flex' style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <PostCard post={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
