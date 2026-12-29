import Image from 'next/image'
import Link from 'next/link'

import { ArrowDownIcon } from 'lucide-react'

import Certificate from '@/components/site/Certificate'
import ContactBand from '@/components/site/ContactBand'
import CourseList from '@/components/site/CourseList'
import Faq from '@/components/site/Faq'
import { GOALS } from '@/components/site/goals'
import { MENTORS } from '@/components/site/mentors'
import PathList from '@/components/site/PathList'
import TryLesson from '@/components/site/lessons/TryLesson'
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
      <section>
        <div className='grid items-stretch gap-y-10 lg:grid-cols-[1fr_1.2fr]'>
          <div className='flex flex-col justify-between gap-12 px-[var(--gutter)] pt-8 sm:pt-12 lg:pt-16'>
            <div>
              <h1 className='text-[clamp(2.6rem,5vw,5.4rem)] !leading-[1]'>
                Learn video, design, 3D and AI <span className='accent'>in a working studio</span>
              </h1>
              <div className='mt-9 flex flex-col gap-3 sm:flex-row'>
                <Link href='/courses' className='btn btn-ink btn-lg'>
                  Explore courses
                </Link>
                <a href='#try' className='btn btn-ghost btn-lg'>
                  Try a lesson
                </a>
              </div>
            </div>
            <div>
              <p className='text-ink-soft'>I want to become a</p>
              <ul className='border-line mt-3 grid border-t sm:grid-cols-2 sm:gap-x-8'>
                {GOALS.map(g => (
                  <li key={g.id} className='border-line border-b'>
                    <a
                      href={`#${g.id}`}
                      className='group flex items-center justify-between gap-4 py-3 text-lg font-semibold tracking-[-0.02em]'
                    >
                      {g.label}
                      <ArrowDownIcon className='ease-quint size-4 transition-transform duration-300 group-hover:translate-y-0.5' />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Image
            src='/img/student.webp'
            alt='A student studying at a desk, seen on the screen of a film camera'
            width={1330}
            height={1000}
            priority
            sizes='(min-width: 1024px) 55vw, 100vw'
            className='aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[min(80vh,46rem)]'
          />
        </div>
        <dl className='wrap grid grid-cols-2 gap-x-6 gap-y-6 pt-10 lg:grid-cols-4'>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className='text-lg font-semibold tracking-[-0.02em] sm:text-xl'>{k}</dt>
              <dd className='text-ink-soft'>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id='try' className='wrap scroll-mt-24'>
        <SectionHead title='Try a lesson' />
        <div className='mt-5'>
          <TryLesson />
        </div>
      </section>

      <section className='wrap'>
        <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-4'>
          <SectionHead title='Choose your course' />
          <Link href='/courses' className='link text-sm'>
            Filter by field and level
          </Link>
        </div>
        <div className='mt-8'>
          <CourseList courses={courses} />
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
            &ldquo;The company used modern technology &amp; creativity to deliver the work to the clients while keeping
            the same human touch with some icing of originality.&rdquo;
          </blockquote>
          <figcaption className='text-ink-soft mt-6 max-w-xl leading-relaxed'>
            Our first intern, a GGIS student, who learned video, ad reels and Blender here and presented the work at the
            Founders&apos; Flea.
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
