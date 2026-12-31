import Image from 'next/image'
import Link from 'next/link'

import type { Post } from '@/lib/types'

export const postDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className='group flex w-full flex-col'
    >
      <div className='scrub bg-shade relative aspect-[16/10] overflow-hidden rounded-2xl'>
        <Image src={post.cover} alt='' fill sizes='(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw' className='object-cover' />
      </div>
      <div className='pt-4'>
        <p className='text-ink-soft text-sm'>
          {post.tag} · {postDate(post.publishedAt)}
        </p>
        <h3 className='group-hover:text-brand-ink mt-1.5 text-xl transition-colors duration-200 sm:text-2xl'>{post.title}</h3>
        <p className='text-ink-soft mt-2 line-clamp-3 text-sm leading-relaxed'>{post.excerpt}</p>
      </div>
    </Link>
  )
}
