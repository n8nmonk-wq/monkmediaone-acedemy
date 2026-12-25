import type { Metadata } from 'next'
import Image from 'next/image'

import ContactBand from '@/components/site/ContactBand'
import SectionHead from '@/components/site/SectionHead'
import StudioFilm from '@/components/site/StudioFilm'
import StudioProof from '@/components/site/StudioProof'
import TeamRow from '@/components/site/TeamRow'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad making films, ads, brands and software since 2017.'
}

const STEPS = [
  ['You get a brief', 'Projects are modelled on what brands send us, with a format, a deadline and a clear goal.'],
  ['A mentor reviews your work', 'The people who teach here do this work for clients. They review yours to the same standard.'],
  ['You finish something real', 'Every course ends in work you can show, plus a mentor-signed certificate.']
]

const FAMILY = [
  ['Monk Media One', 'The agency: video, marketing, design and brand strategy.', 'https://www.monkmediaone.com'],
  ['Our work', 'The portfolio: films, campaigns and brands we have made for clients.', 'https://www.monkmediaone.in'],
  ['Monk Media One Tech', 'AI automation, websites and software for businesses.', 'https://www.monkmediaone.tech']
]

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-24 sm:gap-32 lg:gap-40'>
      <section>
        <div className='wrap grid gap-8 pt-8 sm:pt-14 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16'>
          <h1 className='text-[clamp(2.6rem,6.4vw,6.5rem)] !leading-[0.98]'>
            A working studio <span className='accent'>that also teaches</span>
          </h1>
          <p className='text-ink-soft max-w-xl text-base leading-relaxed sm:text-lg'>
            Monk Media One has made films, ads, brands and software for clients since 2017. The Academy opens the same studio in Ahmedabad to
            students, career starters and professionals.
          </p>
        </div>
        <div className='settle mt-10 h-[clamp(16rem,46vw,46rem)] overflow-hidden sm:mt-14'>
          <Image
            src='/img/studio-set.webp'
            alt='The Monk Media One crew setting up lights and a camera on a film set'
            width={1600}
            height={760}
            priority
            sizes='100vw'
            className='h-full w-full object-cover'
          />
        </div>
      </section>

      <section className='wrap'>
        <StudioProof />
      </section>

      <section className='wrap'>
        <SectionHead title='How we teach' />
        <ol className='mt-8 grid gap-10 lg:grid-cols-3'>
          {STEPS.map(([title, text], i) => (
            <li key={title} className='border-ink border-t-2 pt-5'>
              <h3 className='text-xl'>
                {i + 1}. {title}
              </h3>
              <p className='text-ink-soft mt-2 leading-relaxed'>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className='wrap'>
        <SectionHead title='The people here' />
        <div className='mt-8'>
          <TeamRow />
        </div>
      </section>

      <section className='wrap grid gap-8 lg:grid-cols-[1fr_2.3fr] lg:items-end lg:gap-16'>
        <SectionHead title='A film from this studio' lead='An ad we made for Paytm.' />
        <StudioFilm />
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

      <ContactBand />
    </div>
  )
}
