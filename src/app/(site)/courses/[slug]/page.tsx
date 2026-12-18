import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon, CalendarIcon, CheckIcon, ClockIcon, LayersIcon, MapPinIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { CATEGORY_STYLE } from '@/components/site/data'
import { getCourse, getCourses } from '@/lib/store'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug)

  if (!course) return {}

  return { title: course.title, description: course.summary, openGraph: { images: [course.image] } }
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const [course, all] = await Promise.all([getCourse(slug), getCourses()])

  if (!course) notFound()

  const style = CATEGORY_STYLE[course.category] ?? CATEGORY_STYLE.Video
  const related = all.filter(c => c.slug !== course.slug && c.category === course.category).slice(0, 3)
  const more = related.length ? related : all.filter(c => c.slug !== course.slug).slice(0, 3)

  const facts = [
    { icon: CalendarIcon, label: 'Length', value: course.weeks === 1 ? '1 week' : `${course.weeks} weeks` },
    { icon: ClockIcon, label: 'Time', value: `${course.hoursPerWeek} hrs / week` },
    { icon: LayersIcon, label: 'Level', value: course.level },
    { icon: MapPinIcon, label: 'Where', value: 'Ahmedabad studio' }
  ]

  return (
    <>
      <div className='mx-auto max-w-7xl px-4 pt-8 sm:px-6'>
        <Link href='/courses' className='text-ink-soft hover:text-ink inline-flex items-center gap-1.5 text-sm'>
          <ArrowLeftIcon className='size-4' /> All courses
        </Link>
      </div>

      <section className='mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-12'>
        <div>
          <div className='flex flex-wrap gap-2 text-xs font-medium'>
            <span className={`rounded-full px-2.5 py-1 ${style.chip}`}>{course.category}</span>
            <span className='rounded-full border border-black/10 px-2.5 py-1'>{course.format}</span>
            {course.badge && <span className='bg-ink rounded-full px-2.5 py-1 text-white'>{course.badge}</span>}
          </div>
          <h1 className='mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] font-bold'>{course.title}</h1>
          <p className='text-ink-soft mt-4 text-lg leading-relaxed'>{course.summary}</p>
          {course.description && <p className='mt-4 leading-relaxed'>{course.description}</p>}

          <Link href={`/enquire?course=${course.slug}`} className='bg-gold mt-6 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold lg:hidden'>
            Enquire about this course
          </Link>

          <dl className='mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {facts.map(f => (
              <div key={f.label} className='rounded-2xl bg-white p-4'>
                <f.icon className='text-sapphire size-5' />
                <dt className='text-ink-soft mt-2 text-xs'>{f.label}</dt>
                <dd className='font-semibold'>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className='flex flex-col gap-5'>
          <div className='relative aspect-[4/3] overflow-hidden rounded-3xl'>
            <Image src={course.image} alt='' fill priority sizes='(min-width: 1024px) 40vw, 100vw' className='object-cover' />
          </div>
          <div className='rounded-3xl bg-white p-6'>
            <p className='font-semibold'>Next batch: dates on request</p>
            <p className='text-ink-soft mt-1 text-sm'>Fees and timings depend on the batch. We reply within one working day.</p>
            <Link href={`/enquire?course=${course.slug}`} className='bg-gold mt-4 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold'>
              Enquire about this course
            </Link>
          </div>
        </div>
      </section>

      <section className='mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2'>
        <div className='rounded-3xl bg-white p-7'>
          <h2 className='text-2xl font-bold'>What you&apos;ll cover</h2>
          <ol className='mt-5 grid gap-3'>
            {course.modules.map((m, i) => (
              <li key={m} className='flex gap-4'>
                <span className='bg-cream grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold'>{i + 1}</span>
                <span className='pt-1'>{m}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className='bg-ink rounded-3xl p-7 text-white'>
          <h2 className='text-2xl font-bold'>You leave with</h2>
          <ul className='mt-5 grid gap-3'>
            {course.outcomes.map(o => (
              <li key={o} className='flex gap-3'>
                <CheckIcon className='text-gold mt-0.5 size-5 shrink-0' />
                {o}
              </li>
            ))}
            <li className='flex gap-3'>
              <CheckIcon className='text-gold mt-0.5 size-5 shrink-0' />A mentor-signed certificate
            </li>
          </ul>
        </div>
      </section>

      {more.length > 0 && (
        <section className='bg-white'>
          <div className='mx-auto max-w-7xl px-4 py-16 sm:px-6'>
            <h2 className='text-3xl font-bold'>You might also like</h2>
            <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {more.map(c => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
