import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon, CheckIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { getCourse, getCourses } from '@/lib/store'
import { enrol } from '@/lib/student-actions'
import { parseModule } from '@/lib/types'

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

  const details = (
    [
      ['Who it is for', course.audience],
      ['What you need', course.requirements],
      ['Tools you will use', course.tools]
    ] as const
  ).flatMap(([title, items]) => (items?.length ? [[title, items] as const] : []))

  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <div className='wrap grid gap-x-16 gap-y-10 pt-6 sm:pt-8 lg:grid-cols-[1fr_24rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[1fr_27rem]'>
        <header>
          <Link href='/courses' className='text-ink-soft hover:text-ink inline-flex items-center gap-1.5 text-sm transition-colors duration-200'>
            <ArrowLeftIcon className='size-4' /> All courses
          </Link>
          <h1 className='mt-6 text-[clamp(2.2rem,5vw,3.75rem)]'>{course.title}</h1>
          <p className='mt-4 max-w-3xl text-lg leading-relaxed font-medium'>{course.summary}</p>
          {course.description && <p className='text-ink-soft mt-4 max-w-3xl leading-relaxed'>{course.description}</p>}
        </header>

        {/* Price-box position: what it is, how long, and how to apply. Follows the reader on desktop. */}
        <aside className='lg:row-span-2'>
          <div className='border-line overflow-hidden rounded-2xl border lg:sticky lg:top-24'>
            <div className='bg-shade relative aspect-[16/9]'>
              <Image src={course.image} alt='' fill priority sizes='(min-width: 1024px) 27rem, 92vw' className='object-cover' />
            </div>
            <div className='p-5 sm:p-6'>
              <dl className='text-sm'>
                {facts.map(([k, v]) => (
                  <div key={k} className='border-line flex justify-between gap-4 border-b py-2.5 first:pt-0'>
                    <dt className='text-ink-soft'>{k}</dt>
                    <dd className='text-right font-medium'>{v}</dd>
                  </div>
                ))}
              </dl>
              <form action={enrol} className='mt-5'>
                <input type='hidden' name='course' value={course.slug} />
                <button type='submit' className='btn btn-ink btn-lg w-full'>
                  Apply for this course
                </button>
              </form>
              <Link href={`/enquire?course=${course.slug}`} className='btn btn-ghost btn-lg mt-2.5 w-full'>
                Get dates and fees
              </Link>
              <p className='text-ink-soft mt-4 text-sm leading-relaxed'>Applying needs a free account and no payment. We reply within one working day.</p>
            </div>
          </div>
        </aside>

        <div className='flex min-w-0 flex-col gap-14'>
          <section>
            <h2 className='text-2xl sm:text-3xl'>What you will make</h2>
            <ul className='mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2'>
              {[...course.outcomes, 'A mentor-signed certificate'].map(o => (
                <li key={o} className='flex gap-3'>
                  <CheckIcon className='text-brand mt-1 size-4 shrink-0' strokeWidth={2.5} />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className='text-2xl sm:text-3xl'>What you will cover</h2>
            <p className='text-ink-soft mt-2'>
              {course.modules.length} modules
              {course.format === 'Studio internship'
                ? ', paced with your mentor over your placement.'
                : ` over ${course.weeks} ${course.weeks === 1 ? 'week' : 'weeks'}, about ${course.weeks * course.hoursPerWeek} hours in total.`}
            </p>
            <ol className='border-line mt-6 overflow-hidden rounded-2xl border'>
              {course.modules.map(parseModule).map((m, i) => (
                <li key={m.title} className='border-line border-b px-5 py-5 last:border-b-0 sm:px-7 sm:py-6'>
                  <h3 className='text-lg'>
                    {i + 1}. {m.title}
                  </h3>
                  {m.topics.length > 0 && (
                    <ul className='text-ink-soft mt-2.5 grid list-disc gap-x-10 gap-y-1.5 pl-5 leading-relaxed xl:grid-cols-2'>
                      {m.topics.map(t => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {details.length > 0 && (
            <div className='grid gap-10 sm:grid-cols-2 xl:grid-cols-3'>
              {details.map(([title, items]) => (
                <section key={title}>
                  <h2 className='text-xl'>{title}</h2>
                  <ul className='text-ink-soft mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed'>
                    {items.map(t => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {more.length > 0 && (
        <section className='wrap'>
          <h2 className='text-2xl sm:text-3xl'>Other courses</h2>
          <div className='mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4'>
            {more.map(c => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
