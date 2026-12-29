import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon } from 'lucide-react'

import Certificate from '@/components/site/Certificate'
import CourseArt from '@/components/site/CourseArt'
import CourseCard from '@/components/site/CourseCard'
import { courseTheme } from '@/components/site/course-theme'
import { MENTORS } from '@/components/site/mentors'
import Syllabus from '@/components/site/Syllabus'
import { getCourse, getCourses } from '@/lib/store'
import { enrol } from '@/lib/student-actions'
import { courseLength } from '@/lib/types'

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
  const more = [...others.filter(c => c.category === course.category), ...others.filter(c => c.category !== course.category)].slice(0, 4)

  const facts = [
    ['Length', course.format === 'Studio internship' ? 'Set with you' : course.weeks === 1 ? '1 week' : `${course.weeks} weeks`],
    ['Time', `${course.hoursPerWeek} hrs / week`],
    ['Level', course.level],
    ['Format', course.format],
    ['Where', 'Ahmedabad studio']
  ]

  const internship = course.format === 'Studio internship'
  const total = internship ? 'Studio internship' : `${courseLength(course)}, ${course.weeks * course.hoursPerWeek} hours`
  const mentor = MENTORS.find(m => m.teaches.some(t => t.slug === course.slug))
  const { bg, fg } = courseTheme(course)

  const lists = (
    [
      ['Who it is for', course.audience],
      ['What you need', course.requirements]
    ] as const
  ).flatMap(([title, items]) => (items?.length ? [[title, items] as const] : []))

  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <div>
        <header style={{ background: bg, color: fg }}>
          <div className='wrap grid items-end gap-x-16 gap-y-10 pt-6 sm:pt-8 lg:grid-cols-[1.15fr_1fr]'>
            <div className='lg:pb-16'>
              <Link href='/courses' className='inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline'>
                <ArrowLeftIcon className='size-4' /> All courses
              </Link>
              <h1 className='mt-8 text-[clamp(2.6rem,5.4vw,5.5rem)] !leading-[0.98] lg:mt-14'>{course.title}</h1>
              <p className='mt-5 max-w-2xl text-lg leading-relaxed font-medium sm:text-xl'>{course.summary}</p>
              <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                <form action={enrol}>
                  <input type='hidden' name='course' value={course.slug} />
                  <button type='submit' className='btn btn-lg w-full' style={{ background: fg, color: fg === '#ffffff' ? '#1b1a18' : '#ffffff' }}>
                    Apply for this course
                  </button>
                </form>
                <a href='#syllabus' className='btn btn-lg shadow-[inset_0_0_0_1.5px_currentColor]'>
                  See the syllabus
                </a>
              </div>
            </div>
            <CourseArt course={course} className='mx-auto block w-full max-w-xl lg:max-w-none' />
          </div>
        </header>
        <dl className='border-line border-b'>
          <div className='wrap grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-3 lg:grid-cols-5'>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className='text-ink-soft text-sm'>{k}</dt>
                <dd className='text-lg font-semibold tracking-[-0.02em]'>{v}</dd>
              </div>
            ))}
          </div>
        </dl>
      </div>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12'>
        <h2 className='text-2xl sm:text-3xl'>What you will make</h2>
        <ol className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {course.outcomes.map((o, i) => (
            <li key={o} className='bg-shade flex min-h-36 flex-col justify-between gap-6 rounded-2xl p-5 sm:p-6'>
              <span className='num text-ink-soft text-lg'>{i + 1}</span>
              <span className='text-xl leading-snug font-semibold tracking-[-0.02em]'>{o}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id='syllabus' className='wrap grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12'>
        <div>
          <h2 className='text-2xl sm:text-3xl'>Syllabus</h2>
          <p className='text-ink-soft mt-2'>
            {course.modules.length} modules{internship ? ', paced with your mentor' : `, about ${course.weeks * course.hoursPerWeek} hours`}
          </p>
        </div>
        <Syllabus modules={course.modules} />
      </section>

      {!!course.tools?.length && (
        <section className='wrap grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12'>
          <h2 className='text-2xl sm:text-3xl'>Tools you will use</h2>
          <ul className='flex flex-wrap gap-3'>
            {course.tools.map(t => (
              <li key={t} className='border-line rounded-xl border px-5 py-3.5 font-medium'>
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className='wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20'>
        <div className='flex flex-col gap-10'>
          {mentor && (
            <div>
              <h2 className='text-2xl sm:text-3xl'>Your mentor</h2>
              <p className='mt-4 text-xl font-semibold tracking-[-0.02em]'>
                {mentor.name && `${mentor.name}, `}
                {mentor.role}
              </p>
              <p className='text-ink-soft mt-1 max-w-lg leading-relaxed'>{mentor.focus}</p>
            </div>
          )}
          {lists.map(([title, items]) => (
            <div key={title}>
              <h2 className='text-2xl sm:text-3xl'>{title}</h2>
              <ul className='text-ink-soft mt-4 grid list-disc gap-1.5 pl-5 leading-relaxed'>
                {items.map(t => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Certificate course={course.title} detail={total} />
      </section>

      <section className='wrap'>
        <div className='flex flex-col items-start justify-between gap-6 rounded-2xl px-6 py-10 sm:px-12 lg:flex-row lg:items-center' style={{ background: bg, color: fg }}>
          <div>
            <h2 className='text-2xl sm:text-3xl'>Next batch dates and fees</h2>
            <p className='mt-2'>Ask us and we reply within one working day.</p>
          </div>
          <Link href={`/enquire?course=${course.slug}`} className='btn btn-lg' style={{ background: fg, color: fg === '#ffffff' ? '#1b1a18' : '#ffffff' }}>
            Get dates and fees
          </Link>
        </div>
      </section>

      {more.length > 0 && (
        <section className='wrap'>
          <h2 className='text-2xl sm:text-3xl'>Other courses</h2>
          <div className='mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
            {more.map(c => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
