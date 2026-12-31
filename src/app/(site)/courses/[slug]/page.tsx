import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon } from 'lucide-react'

import CourseList from '@/components/site/CourseList'
import CourseWord from '@/components/site/CourseWord'
import { MENTORS } from '@/components/site/mentors'
import { getCourse, getCourses } from '@/lib/store'
import { enrol } from '@/lib/student-actions'
import { courseLength, courseWord } from '@/lib/types'

const LEVEL_TEXT = {
  Starter: 'No experience needed',
  Builder: 'For people who know the basics',
  Pro: 'For working creators'
}

type Props = { params: Promise<{ slug: string }> }

// Every course page is built ahead of time and rebuilt when a course is saved in the admin.
export async function generateStaticParams() {
  return (await getCourses()).map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug)

  if (!course) return {}

  return { title: course.title, description: course.summary, openGraph: { images: [course.image] } }
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const [course, all] = await Promise.all([getCourse(slug), getCourses()])

  if (!course) notFound()

  // Same field first, then the rest of the catalog.
  const others = all.filter(c => c.slug !== course.slug)

  const more = [
    ...others.filter(c => c.category === course.category),
    ...others.filter(c => c.category !== course.category)
  ].slice(0, 4)

  const mentor = MENTORS.find(m => m.teaches.some(t => t.slug === course.slug))

  const facts = [courseLength(course), LEVEL_TEXT[course.level], 'Ahmedabad studio', mentor && `Taught by ${/^[AEIOU]/.test(mentor.role) ? 'an' : 'a'} ${mentor.role}`].filter(Boolean)

  return (
    <div className='flex flex-col gap-20 sm:gap-28 lg:gap-36'>
      <header className='grid lg:min-h-[min(86vh,60rem)] lg:grid-cols-[1fr_1.2fr]'>
        <div className='flex flex-col px-[var(--gutter)] pt-6 pb-12 sm:pt-8'>
          <Link
            href='/courses'
            className='text-ink-soft hover:text-ink inline-flex w-fit items-center gap-1.5 text-sm transition-colors duration-200'
          >
            <ArrowLeftIcon className='size-4' /> All courses
          </Link>
          <div className='my-auto pt-10'>
            <h1 className='pop-in text-[clamp(2.7rem,5.4vw,7rem)] !leading-[1.02] !font-semibold !tracking-[-0.05em]'>{course.title}</h1>
            <p className='mt-6 max-w-xl text-lg leading-relaxed sm:text-xl'>{course.summary}</p>
            <div className='mt-9 flex flex-col gap-3 sm:flex-row'>
              <Link href={`/enquire?course=${course.slug}`} className='btn btn-ink btn-lg'>
                Request course details
              </Link>
              <form action={enrol}>
                <input type='hidden' name='course' value={course.slug} />
                <button type='submit' className='btn btn-ghost btn-lg w-full'>
                  Apply
                </button>
              </form>
            </div>
            <ul className='text-ink-soft mt-10 flex flex-wrap gap-x-7 gap-y-2'>
              {facts.map(f => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className='tile grid place-items-center p-6 max-lg:order-first sm:p-12'>
          <CourseWord {...courseWord(course)} className='w-full max-w-[64rem]' />
        </div>
      </header>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <h2 className='t-title rise lg:sticky lg:top-28 lg:self-start'>You will make</h2>
        <ul>
          {course.outcomes.map(o => (
            <li
              key={o}
              className='make py-5 text-[clamp(1.5rem,3.4vw,3.25rem)] leading-tight font-semibold tracking-[-0.045em] sm:py-7'
            >
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      {more.length > 0 && (
        <section className='wrap'>
          <h2 className='t-title rise'>Other courses</h2>
          <div className='mt-8'>
            <CourseList courses={more} />
          </div>
        </section>
      )}
    </div>
  )
}
