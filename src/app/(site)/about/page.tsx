import type { Metadata } from 'next'

import { ArrowUpRightIcon } from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import { CONTACT } from '@/components/site/data'
import { PinArt } from '@/components/site/HeroArt'
import OpenNow from '@/components/site/OpenNow'
import StudioProof from '@/components/site/StudioProof'
import TeamRow from '@/components/site/TeamRow'
import { Grow, PageTitle } from '@/components/site/Words'
import type { Motion } from '@/lib/types'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Monk Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad making films, ads, brands and software since 2017.'
}

const FAMILY: { name: string; what: string; href: string; word: string; motion: Motion; tone: string }[] = [
  { name: 'Monk Media One', what: 'The agency', href: 'https://www.monkmediaone.com', word: 'Brand', motion: 'stretch', tone: 'gold' },
  { name: 'Our work', what: 'Films, campaigns and brands', href: 'https://www.monkmediaone.in', word: 'Play', motion: 'story', tone: 'ink' },
  { name: 'Monk Media One Tech', what: 'AI, websites and software', href: 'https://www.monkmediaone.tech', word: 'Code', motion: 'type', tone: 'blue' }
]

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-24 sm:gap-32 lg:gap-40'>
      <section className='wrap pt-8 sm:pt-14'>
        <PageTitle text='A working studio that also teaches.' className='max-w-[9em]'>
          A working studio that also <Grow at={0.7}>teaches.</Grow>
        </PageTitle>
        <h2 className='sr-only'>The team</h2>
        <div className='mt-12 sm:mt-16'>
          <TeamRow />
        </div>
      </section>

      <section className='wrap overflow-x-clip'>
        <h2 className='sr-only'>The studio in numbers</h2>
        <StudioProof />
      </section>

      <section className='wrap'>
        <h2 className='t-title rise'>One studio, three doors.</h2>
        <ul className='mt-10 grid gap-3 md:grid-cols-3 lg:mt-14 lg:gap-4'>
          {FAMILY.map((f, i) => (
            <li key={f.href} className='rise'>
              <a href={f.href} target='_blank' rel='noopener' className='tile tile-loop group flex h-full flex-col justify-between rounded-2xl p-6 md:max-lg:p-5' data-tone={f.tone} style={{ animationDelay: `${i * 0.8}s` }}>
                <CourseWord word={f.word} motion={f.motion} className='w-full max-md:max-h-56' />
                <span className='mt-3 flex items-end justify-between gap-4'>
                  <span>
                    <h3 className='text-xl sm:text-2xl'>{f.name}</h3>
                    <span className='mt-1 block text-base sm:text-lg'>{f.what}</span>
                  </span>
                  <ArrowUpRightIcon className='size-7 shrink-0 transition-transform duration-500 ease-(--spring) group-hover:translate-x-1 group-hover:-translate-y-1' aria-hidden='true' />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className='wrap g12 items-center gap-y-10'>
        <div className='see col-span-12 lg:col-span-5'>
          <PinArt className='w-[clamp(12rem,30vw,32rem)]' />
        </div>
        <div className='rise col-span-12 lg:col-span-7'>
          <h2 className='t-title'>Come and see it.</h2>
          <p className='mt-6 max-w-2xl text-[clamp(1.25rem,2vw,2rem)] leading-snug tracking-[-0.02em]'>{CONTACT.address}</p>
          <OpenNow className='mt-5 text-lg' />
          <a href={CONTACT.maps} target='_blank' rel='noopener' className='btn btn-ink btn-lg mt-8'>
            Open in Maps
          </a>
        </div>
      </section>
    </div>
  )
}
