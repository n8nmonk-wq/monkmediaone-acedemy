import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'

import PostCard, { postDate } from '@/components/site/PostCard'
import Prose from '@/components/site/Prose'
import { getPost, getPosts } from '@/lib/store'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)

  if (!post) return {}

  return { title: post.title, description: post.excerpt, openGraph: { type: 'article', images: [post.cover] } }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const [post, all] = await Promise.all([getPost(slug), getPosts()])

  if (!post) notFound()
  const more = all.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <article className='mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8 sm:pt-16'>
      <div className='mx-auto max-w-3xl'>
        <Link href='/blog' className='fade-up text-ink-soft hover:text-ink inline-flex items-center gap-2 text-sm transition-colors'>
          <ArrowLeftIcon className='size-4' /> All posts
        </Link>
        <div className='fade-up text-ink-faint mt-8 flex items-center gap-3 text-xs' style={{ '--d': '80ms' } as React.CSSProperties}>
          <span className='chip bg-shade text-ink-soft'>{post.tag}</span>
          {postDate(post.publishedAt)}
        </div>
        <h1 className='fade-up mt-5 text-[clamp(2.2rem,5.4vw,3.75rem)]' style={{ '--d': '140ms' } as React.CSSProperties}>
          {post.title}
        </h1>
        <p className='fade-up text-ink-soft mt-6 text-lg leading-relaxed' style={{ '--d': '200ms' } as React.CSSProperties}>
          {post.excerpt}
        </p>
      </div>
      <div className='fade-up bg-shade relative mt-12 aspect-[16/8] overflow-hidden rounded-[2rem]' style={{ '--d': '260ms' } as React.CSSProperties}>
        <Image src={post.cover} alt='' fill priority sizes='100vw' className='object-cover' />
      </div>
      <div className='mx-auto mt-14 max-w-2xl'>
        <Prose body={post.body} />
        <div className='bg-shade mt-16 flex flex-col items-start gap-4 rounded-[1.75rem] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8'>
          <p className='text-ink max-w-sm font-medium'>Want to learn this with a mentor, on real briefs?</p>
          <Link href='/courses' className='btn btn-ink shrink-0'>
            See the courses <ArrowRightIcon className='nudge size-4' />
          </Link>
        </div>
      </div>
      {more.length > 0 && (
        <section className='mt-32'>
          <h2 className='text-2xl sm:text-3xl'>
            Keep <span className='accent'>reading</span>
          </h2>
          <div className='mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {more.map(p => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
