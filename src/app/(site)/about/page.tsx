import type { Metadata } from 'next'

import { CONTACT } from '@/components/site/data'
import SectionHead from '@/components/site/SectionHead'
import StudioProof from '@/components/site/StudioProof'
import TeamRow from '@/components/site/TeamRow'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad making films, ads, brands and software since 2017.'
}

const FAMILY = [
  ['Monk Media One', 'The agency: video, marketing, design and brand strategy.', 'https://www.monkmediaone.com'],
  ['Our work', 'The portfolio: films, campaigns and brands we have made for clients.', 'https://www.monkmediaone.in'],
  ['Monk Media One Tech', 'AI automation, websites and software for businesses.', 'https://www.monkmediaone.tech']
]

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-24 sm:gap-32 lg:gap-40'>
      <section className='wrap pt-8 sm:pt-14'>
        <div className='grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16'>
          <h1 className='text-[clamp(2.6rem,6.4vw,6.5rem)] !leading-[0.98]'>
            A working studio <span className='accent'>that also teaches</span>
          </h1>
          <p className='text-ink-soft max-w-xl text-base leading-relaxed sm:text-lg'>
            Monk Media One has made films, ads, brands and software for clients since 2017. The Academy opens the same studio in Ahmedabad to
            students, career starters and professionals.
          </p>
        </div>
        <h2 className='sr-only'>The team</h2>
        <div className='mt-12 sm:mt-16'>
          <TeamRow />
        </div>
      </section>

      <section className='wrap'>
        <SectionHead title='Who we work for' />
        <div className='mt-8'>
          <StudioProof />
        </div>
      </section>

      <section className='wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='The rest of Monk Media One' />
        <ul className='border-line border-t'>
          {FAMILY.map(([name, what, href]) => (
            <li key={name} className='border-line grid gap-x-8 gap-y-1.5 border-b py-5 md:grid-cols-[14rem_1fr_auto]'>
              <h3 className='text-base'>{name}</h3>
              <p className='text-ink-soft text-sm leading-relaxed'>{what}</p>
              <a href={href} target='_blank' rel='noopener' className='link justify-self-start text-sm'>
                {href.replace('https://www.', '')}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className='wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='Come and see it' />
        <div>
          <p className='max-w-3xl text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.2] font-light tracking-[-0.035em]'>{CONTACT.address}</p>
          <p className='text-ink-soft mt-5'>{CONTACT.hours}</p>
          <p className='mt-6 flex flex-wrap gap-x-8 gap-y-3'>
            <a href={CONTACT.maps} target='_blank' rel='noopener' className='link'>
              Open in Maps
            </a>
            <a href={CONTACT.phoneHref} className='link'>
              {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className='link'>
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
