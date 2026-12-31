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
    <article className='wrap pt-10 sm:pt-16'>
      <div className='read-bar' aria-hidden='true' />
      <div className='mx-auto max-w-3xl'>
        <Link href='/blog' className='text-ink-soft hover:text-ink inline-flex items-center gap-2 text-sm transition-colors'>
          <ArrowLeftIcon className='size-4' /> All posts
        </Link>
        <p className='text-ink-soft mt-8 text-sm'>
          {post.tag} · {postDate(post.publishedAt)}
        </p>
        <h1 className='pop-in mt-5 text-[clamp(2.2rem,5.4vw,4.25rem)] !font-semibold !tracking-[-0.045em]'>
          {post.title}
        </h1>
        <p className='text-ink-soft mt-6 text-lg leading-relaxed'>
          {post.excerpt}
        </p>
      </div>
      <div className='open-up bg-shade relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl'>
        <Image src={post.cover} alt='' fill priority sizes='(min-width: 1024px) 64rem, 92vw' className='object-cover' />
      </div>
      <div className='mx-auto mt-14 max-w-2xl'>
        <Prose body={post.body} />
        <div className='bg-shade mt-16 flex flex-col items-start gap-4 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8'>
          <p className='text-ink max-w-sm font-medium'>Want to learn this with a mentor, on real briefs?</p>
          <Link href='/courses' className='btn btn-ink group shrink-0'>
            See the courses <ArrowRightIcon className='size-4 transition-transform duration-500 ease-(--spring) group-hover:translate-x-1' />
          </Link>
        </div>
      </div>
      {more.length > 0 && (
        <section className='mt-20'>
          <h2 className='text-2xl sm:text-3xl'>More posts</h2>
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
