import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { CATEGORY_STYLE } from '@/components/site/data'
import { getCourse, getCourses } from '@/lib/store'
import { enrol } from '@/lib/student-actions'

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

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const [course, all] = await Promise.all([getCourse(slug), getCourses()])

  if (!course) notFound()

  const style = CATEGORY_STYLE[course.category] ?? CATEGORY_STYLE.Video
  const related = all.filter(c => c.slug !== course.slug && c.category === course.category).slice(0, 3)
  const more = related.length ? related : all.filter(c => c.slug !== course.slug).slice(0, 3)

  const facts = [
    ['Length', course.format === 'Studio internship' ? 'Set with you' : course.weeks === 1 ? '1 week' : `${course.weeks} weeks`],
    ['Time', `${course.hoursPerWeek} hrs / week`],
    ['Level', course.level],
    ['Where', 'Ahmedabad studio']
  ]

  const cta = (
    <div className='shadow-soft rounded-[1.5rem] bg-white p-6'>
      <p className='font-semibold'>Next batch: dates on request</p>
      <p className='text-ink-soft mt-1 text-sm'>Fees and timings depend on the batch. We reply within one working day.</p>
      <form action={enrol} className='mt-5'>
        <input type='hidden' name='course' value={course.slug} />
        <button type='submit' className='btn btn-ink btn-lg w-full'>
          Apply for this course <ArrowRightIcon className='nudge size-4' />
        </button>
      </form>
      <Link href={`/enquire?course=${course.slug}`} className='btn btn-ghost btn-lg mt-2.5 w-full'>
        Ask a question first
      </Link>
      <p className='text-ink-faint mt-3 text-center text-xs'>Applying needs a free account. No payment now.</p>
    </div>
  )

  return (
    <div className='flex flex-col gap-28 sm:gap-36'>
      <section className='mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12'>
        <Link href='/courses' className='fade-up text-ink-soft hover:text-ink group inline-flex items-center gap-1.5 text-sm transition-colors'>
          <ArrowLeftIcon className='size-4 transition-transform duration-200 group-hover:-translate-x-0.5' /> All courses
        </Link>

        <div className='mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16'>
          <div>
            <div className='fade-up flex flex-wrap items-center gap-2' style={d(60)}>
              <span className={`chip ${style.chip}`}>{course.category}</span>
              <span className='chip bg-shade text-ink-soft'>{course.format}</span>
              {course.badge && <span className='chip bg-ink text-white'>{course.badge}</span>}
            </div>
            <h1 className='fade-up mt-6 text-[clamp(2.4rem,5.5vw,4.25rem)]' style={d(120)}>
              {course.title}
            </h1>
            <p className='fade-up text-ink-soft mt-6 max-w-xl text-[1.05rem] leading-relaxed' style={d(200)}>
              {course.summary}
            </p>
            {course.description && (
              <p className='fade-up mt-4 max-w-xl leading-relaxed' style={d(260)}>
                {course.description}
              </p>
            )}

            <dl className='fade-up bg-line border-line mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4' style={d(320)}>
              {facts.map(([k, v]) => (
                <div key={k} className='bg-white px-5 py-4'>
                  <dt className='label text-ink-faint'>{k}</dt>
                  <dd className='mt-1.5 text-[0.95rem] font-medium'>{v}</dd>
                </div>
              ))}
            </dl>

            <div className='mt-8 lg:hidden'>{cta}</div>
          </div>

          <div className='fade-up flex flex-col gap-4' style={d(160)}>
            <div className='bg-shade relative aspect-[4/3] overflow-hidden rounded-[1.75rem]'>
              <Image src={course.image} alt='' fill priority sizes='(min-width: 1024px) 40vw, 100vw' className='object-cover' />
            </div>
            <div className='max-lg:hidden'>{cta}</div>
          </div>
        </div>
      </section>

      <section className='mx-auto grid w-full max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-2'>
        <div data-reveal className='shadow-soft rounded-[1.75rem] bg-white p-7 sm:p-10'>
          <p className='label text-ink-faint'>Syllabus</p>
          <h2 className='mt-3 text-2xl sm:text-3xl'>What you&apos;ll cover</h2>
          <ol className='mt-8'>
            {course.modules.map((m, i) => (
              <li key={m} className='border-line flex items-baseline gap-5 border-t py-4'>
                <span className='label text-ink-faint w-6'>{String(i + 1).padStart(2, '0')}</span>
                <span className='text-[0.95rem]'>{m}</span>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal style={d(90)} className='bg-ink rounded-[1.75rem] p-7 text-white sm:p-10'>
          <p className='label text-white/40'>Outcomes</p>
          <h2 className='mt-3 text-2xl sm:text-3xl'>
            You <span className='accent text-gold'>leave with</span>
          </h2>
          <ul className='mt-8'>
            {[...course.outcomes, 'A mentor-signed certificate'].map(o => (
              <li key={o} className='flex items-center gap-4 border-t border-white/10 py-4'>
                <CheckIcon className='text-gold size-4 shrink-0' />
                <span className='text-[0.95rem] text-white/85'>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {more.length > 0 && (
        <section className='mx-auto w-full max-w-7xl px-5 sm:px-8'>
          <h2 data-reveal className='text-[clamp(1.8rem,3.6vw,2.6rem)]'>
            You might <span className='accent'>also like</span>
          </h2>
          <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
            {more.map((c, i) => (
              <div key={c.slug} data-reveal style={d(i * 90)} className='flex'>
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
