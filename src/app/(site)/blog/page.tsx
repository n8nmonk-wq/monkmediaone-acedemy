import type { Metadata } from 'next'

import PostCard from '@/components/site/PostCard'
import SectionHead from '@/components/site/SectionHead'
import { getPosts } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides on video editing, 3D, design, AI tools and creative careers from the Monk Media One studio.'
}

export default async function BlogPage() {
  const [lead, ...rest] = await getPosts()

  return (
    <div className='mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16'>
      <SectionHead
        as='h1'
        eyebrow='Blog'
        title={
          <>
            Notes from <span className='accent'>the studio floor</span>
          </>
        }
        lead='Practical guides on editing, 3D, design, AI tools and creative careers, written by the people who teach here.'
      />
      {!lead ? (
        <p className='text-ink-soft mt-14'>The first posts are on their way.</p>
      ) : (
        <div className='mt-14 flex flex-col gap-5'>
          <div data-reveal>
            <PostCard post={lead} large />
          </div>
          {rest.length > 0 && (
            <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {rest.map((p, i) => (
                <div key={p.id} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                  <PostCard post={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
