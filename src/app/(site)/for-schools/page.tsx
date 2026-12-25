import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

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
    text: 'Hands-on sessions on AI video, storytelling, design and digital marketing for a class or club. We confirm the exact duration in writing before you book.',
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
    <div className='flex flex-col gap-20 sm:gap-28'>
      <section className='grid wrap items-center gap-14 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-20'>
        <div>
          <SectionHead
            as='h1'
            title='Industry exposure for your students'
            lead='GGIS showed what happens when a school lets students explore a real industry early. We would like to do that with more schools and colleges.'
          />
          <Link href='/enquire?interest=school-partnership' className='btn btn-ink btn-lg mt-10'>
            Talk to us about a partnership
          </Link>
        </div>
        <Image
          src='/img/founders-flea.webp'
          alt="Entrance of the GGIS Founders' Flea in Ahmedabad"
          width={900}
          height={440}
          priority
          sizes='(min-width: 1024px) 46vw, 92vw'
          className='w-full rounded-2xl'
        />
      </section>

      <section className='wrap'>
        <SectionHead title='What we offer' />
        <div className='mt-8 grid gap-10 lg:grid-cols-3'>
          {OFFERS.map(o => (
            <div key={o.title} className='border-ink border-t-2 pt-5'>
              <h3 className='text-xl'>{o.title}</h3>
              <p className='text-ink-soft mt-2 leading-relaxed'>{o.text}</p>
              <ul className='mt-4 grid list-disc gap-1.5 pl-5'>
                {o.points.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
