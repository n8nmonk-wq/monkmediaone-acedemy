import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { CheckIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

export const metadata: Metadata = {
  title: 'For schools & colleges',
  description: 'School-approved studio internships, on-campus workshops and showcase support from Monk Media One Academy.'
}

const OFFERS = [
  {
    title: 'School-approved internships',
    text: 'Short, structured studio placements. Every intern gets a named mentor, daily hour logs and a final showcase.',
    points: ['Consent handled with families', 'Hours record for the school', 'One finished project']
  },
  {
    title: 'On-campus workshops',
    text: 'Half-day to multi-day sessions on AI video, storytelling, design and content creation for a class or club.',
    points: ['Groups of 15–40', 'Phones are enough for most', 'Fits a timetable slot']
  },
  {
    title: 'Showcase support',
    text: 'We help students turn projects into something they can present at fairs, exhibitions and open days.',
    points: ['Review sessions', 'Presentation coaching', 'Studio-quality polish']
  }
]

export default function SchoolsPage() {
  return (
    <>
      <section className='mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20'>
        <div>
          <SectionHead
            eyebrow='For schools & colleges'
            title='Give students industry exposure before they choose a career'
            lead='GGIS showed what happens when a school lets students explore a real industry early. We would like to do that with more schools and colleges.'
          />
          <Link href='/enquire?interest=school-partnership' className='bg-ink mt-8 inline-flex h-12 items-center rounded-full px-7 font-semibold text-white'>
            Talk to us about a partnership
          </Link>
        </div>
        <div className='overflow-hidden rounded-[2rem] border-4 border-white shadow-xl'>
          <Image src='/img/event/partner-wall.webp' alt='Founders’ Flea partner wall with the Monk Media One logo' width={1280} height={1280} className='aspect-[4/3] object-cover' priority />
        </div>
      </section>

      <section className='bg-white'>
        <div className='mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:px-6 lg:grid-cols-3'>
          {OFFERS.map((o, i) => (
            <div key={o.title} className={`rounded-3xl p-7 ${['bg-gold-soft', 'bg-sapphire-soft', 'bg-coral-soft'][i]}`}>
              <h2 className='text-2xl font-bold'>{o.title}</h2>
              <p className='text-ink-soft mt-3 leading-relaxed'>{o.text}</p>
              <ul className='mt-5 grid gap-2'>
                {o.points.map(p => (
                  <li key={p} className='flex gap-2 text-sm font-medium'>
                    <CheckIcon className='size-4.5 shrink-0' />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
