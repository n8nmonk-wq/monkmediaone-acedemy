import Image from 'next/image'
import Link from 'next/link'

import Certificate from '@/components/site/Certificate'
import ContactBand from '@/components/site/ContactBand'
import CourseCard from '@/components/site/CourseCard'
import Faq from '@/components/site/Faq'
import { GOALS } from '@/components/site/goals'
import { MENTORS } from '@/components/site/mentors'
import PathList from '@/components/site/PathList'
import SectionHead from '@/components/site/SectionHead'
import SyllabusExplorer from '@/components/site/SyllabusExplorer'
import { getCourses } from '@/lib/store'

const STEPS = [
  ['Learn it', 'A mentor shows you the skill on a studio workstation.'],
  ['Make it', 'You use it on a brief like the ones brands send us.'],
  ['Fix it', 'Your mentor reviews the work and you improve it.'],
  ['Keep it', 'You leave with finished projects and a signed certificate.']
]

export default async function HomePage() {
  const courses = await getCourses()
  const weeks = courses.filter(c => c.format !== 'Studio internship').map(c => c.weeks)

  const facts = [
    [`${courses.length} courses`, 'from starter to pro'],
    [`${Math.min(...weeks)} to ${Math.max(...weeks)} weeks`, 'for each course'],
    ['In person', 'at our Ahmedabad studio'],
    ['Certificate', 'signed by your mentor']
  ]

  return (
    <div className='flex flex-col gap-24 sm:gap-32 lg:gap-44'>
      <section className='wrap grid gap-10 pt-6 sm:pt-10 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16'>
        <div>
          <h1 className='text-[clamp(2.4rem,4.4vw,4.5rem)]'>
            Learn the creative skills <span className='accent'>studios work with</span>
          </h1>
          <p className='text-ink-soft mt-6 max-w-xl text-base leading-relaxed sm:text-lg'>
            Courses in video, 3D, design, marketing and AI, taught by the people who do it for clients.
          </p>
          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Link href='/courses' className='btn btn-ink btn-lg'>
              Explore courses
            </Link>
            <Link href='/enquire' className='btn btn-ghost btn-lg'>
              Get dates and fees
            </Link>
          </div>
          <p className='mt-10 font-medium'>I want to become a</p>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {GOALS.map(g => (
              <li key={g.id}>
                <a href={`#${g.id}`} className='border-line hover:border-ink inline-flex rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors duration-200'>
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src='/img/student.webp'
          alt='A student studying at a desk, seen on the screen of a film camera'
          width={1330}
          height={1000}
          priority
          sizes='(min-width: 1024px) 54vw, 92vw'
          className='aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-auto lg:h-[min(66vh,40rem)]'
        />
        <dl className='border-line grid grid-cols-2 gap-x-6 gap-y-6 border-y py-6 lg:col-span-2 lg:grid-cols-4'>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className='text-lg font-semibold tracking-[-0.02em] sm:text-xl'>{k}</dt>
              <dd className='text-ink-soft text-sm'>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className='wrap'>
        <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-4'>
          <SectionHead title='Choose your course' />
          <Link href='/courses' className='link text-sm'>
            Filter by field and level
          </Link>
        </div>
        <div className='mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          {courses.map(c => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </section>

      <section className='wrap'>
        <SectionHead title='See what you will study' />
        <div className='mt-8'>
          <SyllabusExplorer courses={courses} />
        </div>
      </section>

      <section className='wrap'>
        <SectionHead title='Career paths' lead='Take these courses in order.' />
        <div className='mt-12'>
          <PathList courses={courses} />
        </div>
      </section>

      <section className='wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <SectionHead title='How every course works' />
          <ol className='border-line mt-8 border-t'>
            {STEPS.map(([title, text], i) => (
              <li key={title} className='border-line grid grid-cols-[2.5rem_1fr] border-b py-5'>
                <span className='num text-ink-soft text-xl'>{i + 1}</span>
                <div>
                  <h3 className='text-xl'>{title}</h3>
                  <p className='text-ink-soft mt-1 leading-relaxed'>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Certificate course='AI Video Editing' detail='4 weeks, 24 hours' />
      </section>

      <section className='wrap'>
        <SectionHead title='Your mentors' />
        <ul className='mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 xl:grid-cols-3'>
          {MENTORS.map(m => (
            <li key={m.role}>
              <h3 className='text-xl'>
                {m.name && `${m.name}, `}
                {m.role}
              </h3>
              <p className='text-ink-soft mt-2 max-w-md leading-relaxed'>{m.focus}</p>
              <p className='mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm'>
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

      <section className='wrap grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16'>
        <Image
          src='/img/founders-flea.webp'
          alt="Entrance of the GGIS Founders' Flea in Ahmedabad"
          width={900}
          height={440}
          sizes='(min-width: 1024px) 38vw, 92vw'
          className='aspect-[4/3] w-full rounded-2xl object-cover'
        />
        <figure>
          <blockquote className='text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.2] font-light tracking-[-0.035em]'>
            &ldquo;The company used modern technology &amp; creativity to deliver the work to the clients while keeping the same human touch with some
            icing of originality.&rdquo;
          </blockquote>
          <figcaption className='text-ink-soft mt-6 max-w-xl leading-relaxed'>
            Our first intern, a GGIS student, who learned video, ad reels and Blender here and presented the work at the Founders&apos; Flea.
          </figcaption>
        </figure>
      </section>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='Common questions' />
        <Faq />
      </section>

      <ContactBand />
    </div>
  )
}
