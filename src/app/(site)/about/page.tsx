import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

export const metadata: Metadata = {
  title: 'Our story',
  description: 'How a Grade 7 student’s seven-day studio internship led Monk Media One to open an Academy.'
}

const TIMELINE = [
  ['The assignment', 'GGIS, a school in Ahmedabad, asked students to find real industry exposure in a field they cared about.'],
  ['He found us himself', 'One student loved video editing. He researched who was doing it well and applied to Monk Media One.'],
  ['Consent first', 'We took approval from his school and consent from his parents before he joined.'],
  ['Seven days in the studio', 'Seven hours a day with a mentor: AI-assisted editing, a brand product ad reel, Blender + AI shots.'],
  ['On stage at Founders’ Flea', 'At the school’s public fair he presented his work and represented Monk Media One.'],
  ['The Academy', 'If a week could do that, structured courses could do more. So we opened the studio to learners.']
]

const PHOTOS = [
  ['/img/work/8.webp', 'Monk Media One crew lighting a film set', 'On set'],
  ['/img/work/22.webp', 'A creator meetup led by the team', 'Creator meetups'],
  ['/img/work/1.webp', 'Camera monitor during an industrial shoot', 'Industrial films'],
  ['/img/work/14.webp', 'Interview recording seen on a camera screen', 'Interviews']
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-32 sm:gap-40'>
      <section className='mx-auto grid w-full max-w-7xl gap-14 px-5 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:gap-20'>
        <div>
          <SectionHead
            as='h1'
            eyebrow='Our story'
            title={
              <>
                It started with <span className='accent'>one curious student.</span>
              </>
            }
            lead='Monk Media One has made films, ads, brands and software for clients since 2017. We never planned to teach, until a seventh grader showed us how much a week inside a real studio can do.'
          />
          <ol className='mt-14'>
            {TIMELINE.map(([t, text], i) => (
              <li key={t} data-reveal style={d(i * 70)} className='border-line grid grid-cols-[3rem_1fr] gap-2 border-t py-6'>
                <span className='label text-ink-faint pt-1'>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className='text-base font-semibold tracking-[-0.01em]'>{t}</h2>
                  <p className='text-ink-soft mt-1 text-sm leading-relaxed'>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className='grid grid-cols-2 content-start gap-3 sm:gap-4 lg:sticky lg:top-28'>
          {['founders-flea-gate', 'big-ideas', 'partner-wall', 'reflection'].map((f, i) => (
            <a
              key={f}
              href={`/img/event/${f}.webp`}
              target='_blank'
              rel='noopener'
              className={`fade-up shadow-soft group overflow-hidden rounded-2xl bg-white p-1.5 ${i % 2 ? 'sm:translate-y-10' : ''}`}
              style={d(150 + i * 90)}
            >
              <Image src={`/img/event/${f}.webp`} alt='' width={640} height={640} className='aspect-square rounded-xl object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.03]' />
            </a>
          ))}
        </div>
      </section>

      <section className='mx-auto w-full max-w-7xl px-5 sm:px-8'>
        <SectionHead
          eyebrow='The studio'
          title={
            <>
              You learn where <span className='accent'>client work happens</span>
            </>
          }
          lead='The Academy runs out of the Monk Media One studio on Shyamal Cross Road, Ahmedabad. 900+ projects, 450+ clients and a 4.9 Google rating later, this is where you will sit.'
        />
        <div className='mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {PHOTOS.map(([src, alt, cap], i) => (
            <figure key={src} data-reveal style={d(i * 80)} className='bg-shade group relative aspect-[4/5] overflow-hidden rounded-[1.5rem]'>
              <Image src={src} alt={alt} fill sizes='(min-width: 1024px) 25vw, 50vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.04]' />
              <figcaption className='chip absolute bottom-3 left-3 bg-white/90 backdrop-blur'>{cap}</figcaption>
            </figure>
          ))}
        </div>
        <div data-reveal className='mt-12 flex flex-col gap-3 sm:flex-row'>
          <Link href='/courses' className='btn btn-ink btn-lg'>
            See the courses <ArrowRightIcon className='nudge size-4' />
          </Link>
          <a href='https://www.monkmediaone.com/' target='_blank' rel='noopener' className='btn btn-ghost btn-lg'>
            Visit the agency site <ArrowUpRightIcon className='size-4' />
          </a>
        </div>
      </section>
    </div>
  )
}
