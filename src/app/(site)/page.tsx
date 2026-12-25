import Image from 'next/image'
import Link from 'next/link'

import ContactBand from '@/components/site/ContactBand'
import CourseCard from '@/components/site/CourseCard'
import Faq from '@/components/site/Faq'
import HeroWork from '@/components/site/HeroWork'
import { MENTORS } from '@/components/site/mentors'
import PathList from '@/components/site/PathList'
import SectionHead from '@/components/site/SectionHead'
import SkillStory from '@/components/site/SkillStory'
import StudioFilm from '@/components/site/StudioFilm'
import StudioProof from '@/components/site/StudioProof'
import TeamRow from '@/components/site/TeamRow'
import { getCourses } from '@/lib/store'

const INCLUDED = [
  ['A client-style brief', 'The kind of work brands send us.'],
  ['A mentor beside you', 'Feedback from someone who does this for a living.'],
  ['A studio workstation', 'Our machines and software, during sessions.'],
  ['Work with your name on it', 'Finished projects and a mentor-signed certificate.']
]

export default async function HomePage() {
  const courses = await getCourses()

  return (
    <div className='flex flex-col gap-24 sm:gap-32 lg:gap-44'>
      <section className='wrap grid gap-10 pt-6 sm:pt-10 xl:grid-cols-[1fr_1.55fr] xl:items-center xl:gap-14'>
        <div>
          <h1 className='text-[clamp(2.4rem,4.4vw,4.5rem)]'>
            Learn it beside people <span className='accent'>who do it for a living</span>
          </h1>
          <p className='text-ink-soft mt-6 max-w-xl text-base leading-relaxed sm:text-lg'>
            Video, 3D, design, marketing and AI courses inside a working studio in Ahmedabad.
          </p>
          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Link href='/courses' className='btn btn-ink btn-lg'>
              See all courses
            </Link>
            <Link href='/enquire' className='btn btn-ghost btn-lg'>
              Get dates and fees
            </Link>
          </div>
        </div>
        <div className='grid grid-cols-[1.5fr_1fr] gap-x-2.5 gap-y-3 sm:gap-x-4'>
          <Image
            src='/img/mentor-session.webp'
            alt='A Monk Media One mentor explaining an idea to students sitting around a table'
            width={1080}
            height={900}
            priority
            sizes='(min-width: 1280px) 36vw, 55vw'
            className='h-[clamp(15rem,52vw,38rem)] w-full rounded-2xl object-cover xl:h-[min(66vh,38rem)]'
          />
          <HeroWork />
          <p className='text-ink-soft text-sm'>Learn from our team</p>
          <p className='text-ink-soft text-sm'>to make work like this</p>
        </div>
      </section>

      <section className='wrap'>
        <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-4'>
          <SectionHead title='Pick what you want to make' />
          <Link href='/courses' className='link text-sm'>
            Filter by field and level
          </Link>
        </div>
        <div className='mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4'>
          {courses.map(c => (
            <CourseCard key={c.slug} course={c} poster />
          ))}
        </div>
        <p className='text-ink-soft mt-8 text-sm'>Pictures are from Monk Media One client projects.</p>
      </section>

      <section className='wrap'>
        <SectionHead title='One mouse, four skills' lead='We made all of this for Verity, a gaming brand. Follow one product and see where each course fits.' />
        <div className='mt-10 lg:mt-0'>
          <SkillStory />
        </div>
      </section>

      <section>
        <div className='settle h-[clamp(16rem,46vw,46rem)] overflow-hidden'>
          <Image
            src='/img/studio-set.webp'
            alt='The Monk Media One crew setting up lights and a camera on a film set'
            width={1600}
            height={760}
            sizes='100vw'
            className='h-full w-full object-cover'
          />
        </div>
        <div className='wrap mt-10 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
          <SectionHead title='Every course comes with' />
          <dl className='grid gap-x-12 gap-y-8 sm:grid-cols-2'>
            {INCLUDED.map(([title, text]) => (
              <div key={title}>
                <dt className='text-xl font-semibold tracking-[-0.02em]'>{title}</dt>
                <dd className='text-ink-soft mt-1.5 leading-relaxed'>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className='wrap'>
        <SectionHead title='Going for a career?' lead='The courses to take, in order, and how long each one runs.' />
        <div className='mt-12'>
          <PathList courses={courses} />
        </div>
      </section>

      <section className='wrap'>
        <SectionHead title='The studio you walk into' lead='Designers, editors, marketers and engineers, working on client projects every day.' />
        <div className='mt-10'>
          <TeamRow />
        </div>
        <div className='mt-16 grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16'>
          <h3 className='text-xl sm:text-2xl'>Who teaches what</h3>
          <ul className='grid gap-x-12 gap-y-7 sm:grid-cols-2 xl:grid-cols-3'>
            {MENTORS.map(m => (
              <li key={m.role}>
                <p className='font-semibold tracking-[-0.02em]'>
                  {m.name && `${m.name}, `}
                  {m.role}
                </p>
                <p className='mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm'>
                  {m.teaches.map(t => (
                    <Link key={t.slug} href={`/courses/${t.slug}`} className='link'>
                      {t.label}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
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

      <section className='wrap'>
        <div className='grid gap-8 lg:grid-cols-[1fr_2.3fr] lg:items-end lg:gap-16'>
          <SectionHead title='This is what we do all day' lead='Press play to watch an ad film we made for Paytm.' />
          <StudioFilm />
        </div>
        <div className='mt-12'>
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
