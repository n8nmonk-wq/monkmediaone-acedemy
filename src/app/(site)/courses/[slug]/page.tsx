import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon } from 'lucide-react'

import Certificate from '@/components/site/Certificate'
import CourseList from '@/components/site/CourseList'
import { LESSON_FOR } from '@/components/site/lessons/lesson-for'
import { OneLesson } from '@/components/site/lessons/TryLesson'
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

  const more = [
    ...others.filter(c => c.category === course.category),
    ...others.filter(c => c.category !== course.category)
  ].slice(0, 4)

  const facts = [
    [
      'Length',
      course.format === 'Studio internship' ? 'Set with you' : course.weeks === 1 ? '1 week' : `${course.weeks} weeks`
    ],
    ['Time', `${course.hoursPerWeek} hrs / week`],
    ['Level', course.level],
    ['Format', course.format],
    ['Where', 'Ahmedabad studio']
  ]

  const internship = course.format === 'Studio internship'

  const total = internship
    ? 'Studio internship'
    : `${courseLength(course)}, ${course.weeks * course.hoursPerWeek} hours`

  const mentor = MENTORS.find(m => m.teaches.some(t => t.slug === course.slug))
  const lesson = LESSON_FOR[course.slug]

  const lists = (
    [
      ['Who it is for', course.audience],
      ['What you need', course.requirements]
    ] as const
  ).flatMap(([title, items]) => (items?.length ? [[title, items] as const] : []))

  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <div>
        <header>
          <div className='wrap pt-6 pb-12 sm:pt-8 lg:pb-20'>
            <div className='grid gap-x-16 lg:grid-cols-[1.35fr_1fr] lg:items-end'>
              <Link
                href='/courses'
                className='text-ink-soft hover:text-ink inline-flex w-fit items-center gap-1.5 text-sm transition-colors duration-200 lg:col-span-2'
              >
                <ArrowLeftIcon className='size-4' /> All courses
              </Link>
              <h1 className='mt-8 text-[clamp(2.8rem,8vw,8.5rem)] !leading-[0.95] lg:mt-14'>{course.title}</h1>
              <div>
                <p className='mt-5 max-w-2xl text-lg leading-relaxed font-medium sm:text-xl'>{course.summary}</p>
                <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                  <form action={enrol}>
                    <input type='hidden' name='course' value={course.slug} />
                    <button type='submit' className='btn btn-ink btn-lg w-full'>
                      Apply for this course
                    </button>
                  </form>
                  <a href='#syllabus' className='btn btn-ghost btn-lg'>
                    See the syllabus
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>
        <dl className='border-line border-y'>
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

      {lesson && (
        <section className='wrap'>
          <h2 className='text-2xl sm:text-3xl'>Try it now</h2>
          <div className='mt-6'>
            <OneLesson id={lesson} />
          </div>
        </section>
      )}

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12'>
        <h2 className='text-2xl sm:text-3xl'>What you will make</h2>
        <ol className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {course.outcomes.map((o, i) => (
            <li key={o} className='border-ink flex flex-col gap-6 border-t-2 pt-4'>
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
            {course.modules.length} modules
            {internship ? ', paced with your mentor' : `, about ${course.weeks * course.hoursPerWeek} hours`}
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
        <div className='bg-ink flex flex-col items-start justify-between gap-6 rounded-2xl px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center'>
          <div>
            <h2 className='text-2xl sm:text-3xl'>Next batch dates and fees</h2>
            <p className='mt-2'>Ask us and we reply within one working day.</p>
          </div>
          <Link href={`/enquire?course=${course.slug}`} className='btn btn-lg text-ink bg-white hover:bg-white/90'>
            Get dates and fees
          </Link>
        </div>
      </section>

      {more.length > 0 && (
        <section className='wrap'>
          <h2 className='text-2xl sm:text-3xl'>Other courses</h2>
          <div className='mt-8'>
            <CourseList courses={more} />
          </div>
        </section>
      )}
    </div>
  )
}
