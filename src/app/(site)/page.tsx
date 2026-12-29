import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import ContactBand from '@/components/site/ContactBand'
import CourseList from '@/components/site/CourseList'
import { GOALS } from '@/components/site/goals'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export default async function HomePage() {
  const courses = await getCourses()

  const goals = GOALS.map(g => ({
    ...g,
    weeks: courses.filter(c => (g.slugs as readonly string[]).includes(c.slug)).reduce((n, c) => n + c.weeks, 0)
  }))

  return (
    <div className='flex flex-col gap-20 sm:gap-28 lg:gap-36'>
      <section className='grid items-stretch lg:grid-cols-[1fr_1.2fr]'>
        <div className='flex flex-col justify-center px-[var(--gutter)] py-10 sm:py-14'>
          <h1 className='text-[clamp(2.7rem,5.4vw,7rem)] !leading-[1]'>
            Learn it in class. <span className='accent'>Make it in the studio.</span>
          </h1>
          <p className='mt-7 max-w-xl text-lg leading-relaxed sm:text-xl'>
            Video, design, 3D, marketing and AI courses, in person in Ahmedabad.
          </p>
          <Link href='/courses' className='btn btn-ink btn-lg mt-9 sm:w-fit'>
            Explore courses
          </Link>
        </div>
        <Image
          src='/img/student.webp'
          alt='A student studying at a desk, seen on the screen of a film camera'
          width={1330}
          height={1000}
          priority
          sizes='(min-width: 1024px) 55vw, 100vw'
          className='aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[min(86vh,60rem)]'
        />
      </section>

      <section className='wrap'>
        <SectionHead title='What do you want to learn?' />
        <div className='mt-8'>
          <CourseList courses={courses} />
        </div>
      </section>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='I want to become a' />
        <ul className='border-ink border-t'>
          {goals.map(g => (
            <li key={g.id} className='border-line border-b'>
              <Link href={`/paths#${g.id}`} className='group flex items-baseline justify-between gap-6 py-5 sm:py-6'>
                <span className='ease-quint text-[clamp(1.5rem,3.4vw,3.25rem)] leading-tight font-light tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-3'>
                  {g.label}
                </span>
                <span className='flex shrink-0 items-center gap-4 font-medium'>
                  {g.weeks} weeks
                  <ArrowRightIcon className='ease-quint size-5 transition-transform duration-300 group-hover:translate-x-1 max-sm:hidden' />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className='wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
        <Image
          src='/img/founders-flea.webp'
          alt="Entrance of the GGIS Founders' Flea in Ahmedabad"
          width={900}
          height={440}
          sizes='(min-width: 1024px) 48vw, 92vw'
          className='h-auto w-full rounded-2xl'
        />
        <figure>
          <blockquote className='text-[clamp(1.8rem,3.6vw,3.75rem)] leading-[1.12] font-light tracking-[-0.04em]'>
            &ldquo;&hellip;the same human touch with some icing of originality.&rdquo;
          </blockquote>
          <figcaption className='text-ink-soft mt-6 leading-relaxed'>
            Our first intern, at the Founders&apos; Flea
          </figcaption>
        </figure>
      </section>

      <ContactBand />
    </div>
  )
}
