import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import ContactBand from '@/components/site/ContactBand'
import FirstNotes from '@/components/site/FirstNotes'
import { GOALS } from '@/components/site/goals'
import Opening from '@/components/site/Opening'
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
      <Opening />

      <FirstNotes courses={courses} />

      <section className='wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
        <Image
          src='/img/student.webp'
          alt='A student studying at a desk, seen on the screen of a film camera'
          width={1330}
          height={1000}
          sizes='(min-width: 1024px) 46vw, 92vw'
          className='aspect-[4/3] w-full rounded-2xl object-cover'
        />
        <div>
          <SectionHead title='You learn it in a real studio' />
          <ul className='mt-8 text-lg sm:text-xl'>
            {['In person, at our studio in Ahmedabad.', 'Taught by the people who do this work every day.', 'You leave with finished work of your own.'].map(t => (
              <li key={t} className='border-line border-t py-5'>
                {t}
              </li>
            ))}
          </ul>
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

      <ContactBand />
    </div>
  )
}
