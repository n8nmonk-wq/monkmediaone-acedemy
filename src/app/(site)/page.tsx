import Image from 'next/image'
import Link from 'next/link'

import ContactBand from '@/components/site/ContactBand'
import CourseCard from '@/components/site/CourseCard'
import Faq from '@/components/site/Faq'
import { MENTORS } from '@/components/site/mentors'
import PathList from '@/components/site/PathList'
import SectionHead from '@/components/site/SectionHead'
import StudioProof from '@/components/site/StudioProof'
import { getCourses } from '@/lib/store'

const INCLUDED = [
  ['Projects from client-style briefs', 'You practise on the kind of work brands send our studio.'],
  ['Feedback from a mentor', 'A working professional reviews what you make and tells you what to fix.'],
  ['Studio workstations', 'Use our machines and software during sessions at the Ahmedabad studio.'],
  ['Finished work and a certificate', 'You keep every project for your portfolio, with a mentor-signed certificate.']
]

export default async function HomePage() {
  const courses = await getCourses()

  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <section className='wrap grid items-center gap-10 pt-8 sm:pt-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h1 className='text-[clamp(2.3rem,4.6vw,4.25rem)]'>
            Learn video, 3D, design and marketing <span className='accent sm:block'>from a working studio</span>
          </h1>
          <p className='text-ink-soft mt-6 max-w-xl text-base leading-relaxed sm:text-lg'>
            In-person courses in Ahmedabad, taught by the team at Monk Media One. Learn the skill, work on real-style projects and leave with a
            portfolio.
          </p>
          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Link href='/courses' className='btn btn-ink btn-lg'>
              See all courses
            </Link>
            <Link href='/enquire' className='btn btn-ghost btn-lg'>
              Get dates and fees
            </Link>
          </div>
          <p className='text-ink-soft mt-5 text-sm'>Starter courses need no experience.</p>
        </div>
        <Image
          src='/img/mentor-session.webp'
          alt='A Monk Media One mentor explaining an idea to a group of students sitting around a table'
          width={1400}
          height={903}
          priority
          sizes='(min-width: 1024px) 46vw, 92vw'
          className='w-full rounded-2xl'
        />
      </section>

      <section className='wrap'>
        <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-4'>
          <SectionHead title='Courses' lead='Pick one skill and start. Every course page shows the full syllabus, the tools and what you will make.' />
          <Link href='/courses' className='link text-sm'>
            Filter by field and level
          </Link>
        </div>
        <div className='mt-8 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4'>
          {courses.map(c => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </section>

      <section className='wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='What every course includes' />
        <dl className='grid gap-x-12 gap-y-8 sm:grid-cols-2'>
          {INCLUDED.map(([title, text]) => (
            <div key={title}>
              <dt className='text-lg font-semibold tracking-[-0.02em]'>{title}</dt>
              <dd className='text-ink-soft mt-1.5 leading-relaxed'>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className='wrap'>
        <SectionHead title='Learning for a career?' lead='Take these courses in this order.' />
        <div className='mt-10'>
          <PathList courses={courses} />
        </div>
      </section>

      <section className='wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='Your mentors' lead='The people who teach here also do this work for clients.' />
        <ul className='border-line border-t'>
          {MENTORS.map(m => (
            <li key={m.role} className='border-line grid gap-x-8 gap-y-1.5 border-b py-5 md:grid-cols-[14rem_1fr_13rem]'>
              <div>
                {m.name && <p className='text-ink-soft text-sm'>{m.name}</p>}
                <h3 className='text-base'>{m.role}</h3>
              </div>
              <p className='text-ink-soft text-sm leading-relaxed'>{m.focus}</p>
              <p className='flex flex-col items-start gap-1 text-sm'>
                {m.teaches.map(t => (
                  <Link key={t.slug} href={`/courses/${t.slug}`} className='link'>
                    {t.label}
                  </Link>
                ))}
              </p>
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
          sizes='(min-width: 1024px) 46vw, 92vw'
          className='w-full rounded-2xl'
        />
        <figure>
          <blockquote className='text-[clamp(1.25rem,2vw,1.75rem)] leading-snug font-medium tracking-[-0.02em]'>
            &ldquo;The company used modern technology &amp; creativity to deliver the work to the clients while keeping the same human touch with some
            icing of originality.&rdquo;
          </blockquote>
          <figcaption className='text-ink-soft mt-5 max-w-xl leading-relaxed'>
            From the written reflection of our first intern, a GGIS student who learned AI video editing, ad reels and Blender with us, then
            presented the work at the school&apos;s Founders&apos; Flea.
          </figcaption>
        </figure>
      </section>

      <section className='wrap'>
        <SectionHead title='The studio you learn from' lead='Monk Media One makes films, ads, brands and software for clients.' />
        <div className='mt-8'>
          <StudioProof />
        </div>
      </section>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='Common questions' />
        <Faq />
      </section>

      <ContactBand />
    </div>
  )
}
