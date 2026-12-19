import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad making films, ads, brands and software since 2017.'
}

const BELIEFS = [
  ['Learn on real work', 'Briefs are modelled on what brands send us. You learn the standard a client expects, not just the buttons.'],
  ['Mentors who still ship', 'Everyone who teaches here edits, shoots, designs or builds for clients in the same week.'],
  ['Leave with proof', 'Every course ends in finished pieces you can show, reviewed the way client work is reviewed.']
]

const TIMELINE = [
  ['The assignment', 'GGIS, a school in Ahmedabad, asked its students to find real industry exposure in a field they cared about.'],
  ['He found us himself', 'One Grade 7 student loved video editing, researched who was doing it well, and applied to Monk Media One.'],
  ['Consent first', 'We took approval from his school and consent from his parents before he joined.'],
  ['Inside the studio', 'With a mentor beside him he learned AI-assisted editing, made a brand product ad reel and tried Blender + AI.'],
  ['On stage at Founders’ Flea', 'At the school’s public fair he presented his work and represented the studio.'],
  ['The Academy', 'If a short internship could do that, structured courses could do more. So we opened the studio to learners.']
]

const PHOTOS = [
  ['/img/work/8.webp', 'Monk Media One crew lighting a film set', 'On set'],
  ['/img/work/22.webp', 'A creator meetup led by the team', 'Creator meetups'],
  ['/img/work/1.webp', 'Camera monitor during an industrial shoot', 'Industrial films'],
  ['/img/work/14.webp', 'Interview recording seen on a camera screen', 'Interviews']
]

const FAMILY = [
  { name: 'Monk Media One', what: 'The creative agency: video, marketing, design and brand strategy.', href: 'https://www.monkmediaone.com' },
  { name: 'Our work', what: 'The portfolio: films, campaigns and brands we have made for clients.', href: 'https://www.monkmediaone.in' },
  { name: 'Monk Media One Tech', what: 'AI automation, websites and software for businesses.', href: 'https://www.monkmediaone.tech' }
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties
const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8'

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-32 sm:gap-40'>
      {/* Who we are */}
      <section className={`${wrap} grid items-end gap-12 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
        <SectionHead
          as='h1'
          eyebrow='About us'
          title={
            <>
              A working studio that <span className='accent'>also teaches</span>
            </>
          }
          lead='Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad. We have made films, ads, brands and software for clients since 2017, and we teach the same craft to students, career starters and professionals.'
        />
        <dl data-reveal className='border-line grid grid-cols-3 border-y'>
          {[
            ['900+', 'projects'],
            ['450+', 'clients'],
            ['4.9', 'Google rating']
          ].map(([n, l], i) => (
            <div key={l} className={`py-6 ${i ? 'border-line border-l pl-5 sm:pl-8' : ''}`}>
              <dt className='num text-[2rem] leading-none sm:text-[2.6rem]'>{n}</dt>
              <dd className='text-ink-soft mt-2 text-sm'>{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How we teach */}
      <section className={wrap}>
        <div className='grid gap-4 md:grid-cols-3'>
          {BELIEFS.map(([t, text], i) => (
            <div key={t} data-reveal style={d(i * 90)} className='bg-shade rounded-[1.75rem] p-7 sm:p-8'>
              <span className='num text-ink-faint text-sm'>{String(i + 1).padStart(2, '0')}</span>
              <h3 className='mt-10 text-xl'>{t}</h3>
              <p className='text-ink-soft mt-2 text-sm leading-relaxed'>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The studio */}
      <section className={wrap}>
        <SectionHead
          eyebrow='The studio'
          title={
            <>
              You learn where <span className='accent'>client work happens</span>
            </>
          }
          lead='Classes run out of the Monk Media One studio on Shyamal Cross Road, Ahmedabad, beside live projects.'
        />
        <div className='mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {PHOTOS.map(([src, alt, cap], i) => (
            <figure key={src} data-reveal style={d(i * 80)} className='bg-shade group relative aspect-[4/5] overflow-hidden rounded-[1.5rem]'>
              <Image src={src} alt={alt} fill sizes='(min-width: 1024px) 25vw, 50vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.04]' />
              <figcaption className='chip absolute bottom-3 left-3 bg-white/90 backdrop-blur'>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* How it started */}
      <section className={`${wrap} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <SectionHead
            eyebrow='How the Academy started'
            title={
              <>
                It started with <span className='accent'>one curious student</span>
              </>
            }
          />
          <ol className='mt-12'>
            {TIMELINE.map(([t, text], i) => (
              <li key={t} data-reveal style={d(i * 70)} className='border-line grid grid-cols-[3rem_1fr] gap-2 border-t py-6'>
                <span className='num text-ink-faint pt-0.5 text-sm'>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className='text-base'>{t}</h3>
                  <p className='text-ink-soft mt-1 text-sm leading-relaxed'>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className='grid grid-cols-2 content-start gap-3 sm:gap-4 lg:sticky lg:top-28'>
          {['founders-flea-gate', 'big-ideas', 'partner-wall'].map((f, i) => (
            <div key={f} data-reveal style={d(i * 90)} className={`shadow-soft overflow-hidden rounded-2xl bg-white p-1.5 ${i === 2 ? 'col-span-2' : ''}`}>
              <Image
                src={`/img/event/${f}.webp`}
                alt=''
                width={640}
                height={640}
                className={`w-full rounded-xl object-cover ${i === 2 ? 'aspect-[2/1]' : 'aspect-square'}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* The family */}
      <section className={wrap}>
        <SectionHead
          eyebrow='Monk Media One'
          title={
            <>
              One studio, <span className='accent'>three ways to work with us</span>
            </>
          }
        />
        <div className='mt-12 grid gap-4 md:grid-cols-3'>
          {FAMILY.map((f, i) => (
            <a
              key={f.name}
              href={f.href}
              target='_blank'
              rel='noopener'
              data-reveal
              style={d(i * 90)}
              className='group shadow-soft hover:shadow-soft-lg flex flex-col justify-between gap-12 rounded-[1.75rem] bg-white p-7 transition-shadow duration-300 sm:p-8'
            >
              <div>
                <h3 className='text-xl'>{f.name}</h3>
                <p className='text-ink-soft mt-2 text-sm leading-relaxed'>{f.what}</p>
              </div>
              <span className='nav-link text-ink inline-flex items-center gap-1.5'>
                {f.href.replace('https://www.', '')}
                <ArrowUpRightIcon className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
              </span>
            </a>
          ))}
        </div>
        <div data-reveal className='mt-14 flex flex-col gap-3 sm:flex-row'>
          <Link href='/register' className='btn btn-ink btn-lg'>
            Create your account <ArrowRightIcon className='nudge size-4' />
          </Link>
          <Link href='/courses' className='btn btn-ghost btn-lg'>
            See the courses
          </Link>
        </div>
      </section>
    </div>
  )
}
