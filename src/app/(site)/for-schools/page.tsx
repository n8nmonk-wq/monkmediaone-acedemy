import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { CheckIcon } from 'lucide-react'

import { BadgeArt, BoardArt, StageArt } from '@/components/site/HeroArt'
import { Line, PageTitle } from '@/components/site/Words'

export const metadata: Metadata = {
  title: 'For schools & colleges',
  description: 'School-approved studio internships, on-campus workshops and showcase support from Monk Academy.'
}

const OFFERS = [
  {
    title: 'School-approved internships',
    Art: BadgeArt,
    points: ['A named mentor for every intern', 'Hours record for the school', 'One finished project']
  },
  {
    title: 'On-campus workshops',
    Art: BoardArt,
    points: ['Groups of 15–40', 'Phones are enough for most', 'Fits a timetable slot']
  },
  {
    title: 'Showcase support',
    Art: StageArt,
    points: ['Review sessions', 'Presentation coaching', 'Studio-quality polish']
  }
]

export default function SchoolsPage() {
  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <section className='grid wrap items-center gap-14 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-20'>
        <div>
          <PageTitle text='Industry exposure for your students.' className='!text-[clamp(2.6rem,5.4vw,6rem)]'>
            Industry exposure for your <Line at={0.7}>students.</Line>
          </PageTitle>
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
          className='open-up w-full rounded-2xl'
        />
      </section>

      <section className='wrap'>
        <h2 className='t-title rise'>What we bring to you.</h2>
        <ul className='mt-10 grid gap-3 md:grid-cols-3 lg:mt-14 lg:gap-4'>
          {OFFERS.map((o, i) => (
            <li key={o.title} className='rise bg-shade flex flex-col rounded-2xl p-6 sm:p-8 md:max-lg:p-5'>
              <div className='loop-art' style={{ animationDelay: `${i * 0.6}s` }}>
                <o.Art className='mx-auto my-6 w-[clamp(10rem,16vw,18rem)]' />
              </div>
              <h3 className='mt-6 text-2xl sm:text-[1.75rem]'>{o.title}</h3>
              <ul className='mt-4 grid gap-2 text-lg'>
                {o.points.map(p => (
                  <li key={p} className='flex items-start gap-3'>
                    <CheckIcon className='text-brand mt-1 size-5 shrink-0' strokeWidth={2.5} aria-hidden='true' />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
