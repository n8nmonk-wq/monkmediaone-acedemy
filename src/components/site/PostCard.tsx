import Image from 'next/image'
import Link from 'next/link'

import type { Post } from '@/lib/types'

export const postDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className='group shadow-soft hover:shadow-soft-lg flex rounded-[1.75rem] bg-white p-2 transition-shadow duration-300 w-full flex-col'
    >
      <div className='bg-shade relative overflow-hidden rounded-[1.35rem] aspect-[16/10]'>
        <Image src={post.cover} alt='' fill sizes='(min-width: 1024px) 50vw, 100vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.04]' />
      </div>
      <div className='p-5'>
        <div className='text-ink-faint flex items-center gap-3 text-xs'>
          <span className='chip bg-shade text-ink-soft'>{post.tag}</span>
          {postDate(post.publishedAt)}
        </div>
        <h3 className='mt-4 text-lg'>{post.title}</h3>
        <p className='text-ink-soft mt-3 line-clamp-3 text-sm leading-relaxed'>{post.excerpt}</p>
      </div>
    </Link>
  )
}
