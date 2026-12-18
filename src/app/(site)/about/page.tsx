import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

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

export default function AboutPage() {
  return (
    <>
      <section className='mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20'>
        <div>
          <SectionHead
            eyebrow='Our story'
            title={
              <>
                It started with <span className='brush'>one curious student.</span>
              </>
            }
            lead='Monk Media One has made films, ads, brands and software for clients since 2017. We never planned to teach, until a seventh grader showed us how much a week inside a real studio can do.'
          />
          <ol className='relative mt-10 grid gap-6 border-l-2 border-dashed border-black/15 pl-8'>
            {TIMELINE.map(([t, d], i) => (
              <li key={t} className='relative'>
                <span className={`absolute top-0.5 -left-[2.6rem] grid size-7 place-items-center rounded-full text-xs font-bold ${['bg-gold', 'bg-sapphire text-white', 'bg-coral text-white'][i % 3]}`}>
                  {i + 1}
                </span>
                <h2 className='text-lg font-bold'>{t}</h2>
                <p className='text-ink-soft mt-1 leading-relaxed'>{d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className='grid grid-cols-2 content-start gap-4'>
          {['founders-flea-gate', 'big-ideas', 'partner-wall', 'reflection'].map((f, i) => (
            <a key={f} href={`/img/event/${f}.webp`} target='_blank' rel='noopener' className={`overflow-hidden rounded-2xl border-4 border-white shadow-lg ${i % 2 ? 'mt-8' : ''}`}>
              <Image src={`/img/event/${f}.webp`} alt='' width={640} height={640} className='aspect-square object-cover' />
            </a>
          ))}
        </div>
      </section>

      <section className='bg-white'>
        <div className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
          <SectionHead
            eyebrow='The studio'
            title='You learn where client work happens'
            lead='The Academy runs out of the Monk Media One studio on Shyamal Cross Road, Ahmedabad. 900+ projects, 450+ clients and a 4.9 Google rating later, this is where you will sit.'
          />
          <div className='mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4'>
            {PHOTOS.map(([src, alt, cap]) => (
              <figure key={src} className='relative aspect-[4/5] overflow-hidden rounded-3xl'>
                <Image src={src} alt={alt} fill sizes='(min-width: 1024px) 25vw, 50vw' className='object-cover' />
                <figcaption className='absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold'>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className='mt-12 flex flex-col gap-3 sm:flex-row'>
            <Link href='/courses' className='bg-ink inline-flex h-12 items-center justify-center rounded-full px-7 font-semibold text-white'>
              See the courses
            </Link>
            <a href='https://www.monkmediaone.com/' target='_blank' rel='noopener' className='border-ink inline-flex h-12 items-center justify-center rounded-full border px-7 font-semibold'>
              Visit the agency site
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
