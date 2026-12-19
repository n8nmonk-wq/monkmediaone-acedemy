import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, CheckIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

export const metadata: Metadata = {
  title: 'For schools & colleges',
  description: 'School-approved studio internships, on-campus workshops and showcase support from Monk Media One Academy.'
}

const OFFERS = [
  {
    title: 'School-approved internships',
    text: 'Short, structured studio placements. Every intern gets a named mentor, daily hour logs and a final showcase.',
    points: ['Consent handled with families', 'Hours record for the school', 'One finished project'],
    tint: 'bg-gold-tint',
    dot: 'bg-gold'
  },
  {
    title: 'On-campus workshops',
    text: 'Half-day to multi-day sessions on AI video, storytelling, design and content creation for a class or club.',
    points: ['Groups of 15–40', 'Phones are enough for most', 'Fits a timetable slot'],
    tint: 'bg-brand-tint',
    dot: 'bg-brand'
  },
  {
    title: 'Showcase support',
    text: 'We help students turn projects into something they can present at fairs, exhibitions and open days.',
    points: ['Review sessions', 'Presentation coaching', 'Studio-quality polish'],
    tint: 'bg-coral-tint',
    dot: 'bg-coral'
  }
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function SchoolsPage() {
  return (
    <div className='flex flex-col gap-32 sm:gap-40'>
      <section className='mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:gap-20'>
        <div>
          <SectionHead
            as='h1'
            eyebrow='For schools & colleges'
            title={
              <>
                Industry exposure <span className='accent'>before the big decision</span>
              </>
            }
            lead='GGIS showed what happens when a school lets students explore a real industry early. We would like to do that with more schools and colleges.'
          />
          <Link href='/enquire?interest=school-partnership' className='fade-up btn btn-ink btn-lg mt-10' style={d(300)}>
            Talk to us about a partnership <ArrowRightIcon className='nudge size-4' />
          </Link>
        </div>
        <div className='fade-up shadow-soft-lg overflow-hidden rounded-[1.75rem] bg-white p-2' style={d(150)}>
          <Image src='/img/event/partner-wall.webp' alt='Founders’ Flea partner wall with the Monk Media One logo' width={1280} height={1280} className='aspect-[4/3] rounded-[1.3rem] object-cover' priority />
        </div>
      </section>

      <section className='mx-auto w-full max-w-7xl px-5 sm:px-8'>
        <SectionHead
          center
          eyebrow='What we offer'
          title={
            <>
              Three ways to <span className='accent'>work together</span>
            </>
          }
        />
        <div className='mt-14 grid gap-4 lg:grid-cols-3'>
          {OFFERS.map((o, i) => (
            <div key={o.title} data-reveal style={d(i * 90)} className='shadow-soft flex flex-col rounded-[1.75rem] bg-white p-7 sm:p-8'>
              <span className={`${o.tint} grid size-11 place-items-center rounded-xl`}>
                <span className={`${o.dot} size-2.5 rounded-full`} />
              </span>
              <h2 className='mt-6 text-xl font-semibold tracking-[-0.02em]'>{o.title}</h2>
              <p className='text-ink-soft mt-3 text-sm leading-relaxed'>{o.text}</p>
              <ul className='border-line mt-6 grid gap-3 border-t pt-6'>
                {o.points.map(p => (
                  <li key={p} className='flex items-center gap-3 text-sm'>
                    <CheckIcon className='text-brand size-4 shrink-0' />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
