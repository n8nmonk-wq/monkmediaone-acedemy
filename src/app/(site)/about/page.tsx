import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import ContactBand from '@/components/site/ContactBand'
import SectionHead from '@/components/site/SectionHead'
import StudioProof from '@/components/site/StudioProof'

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

const PHOTOS = [
  ['/img/work/8.webp', 'The crew setting up lights on a film set'],
  ['/img/work/14.webp', 'An interview seen on the camera screen'],
  ['/img/work/1.webp', 'A camera screen during an industrial film shoot']
]

const FAMILY = [
  ['Monk Media One', 'The agency: video, marketing, design and brand strategy.', 'https://www.monkmediaone.com'],
  ['Our work', 'The portfolio: films, campaigns and brands we have made for clients.', 'https://www.monkmediaone.in'],
  ['Monk Media One Tech', 'AI automation, websites and software for businesses.', 'https://www.monkmediaone.tech']
]

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-20 sm:gap-28'>
      <section className='wrap grid items-center gap-10 pt-8 sm:pt-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h1 className='text-[clamp(2.3rem,4.6vw,4.25rem)]'>
            A working studio <span className='accent'>that also teaches</span>
          </h1>
          <p className='text-ink-soft mt-6 max-w-xl text-base leading-relaxed sm:text-lg'>
            Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad. We have made films, ads,
            brands and software for clients since 2017. We teach the same craft to students, career starters and professionals.
          </p>
          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Link href='/courses' className='btn btn-ink btn-lg'>
              See all courses
            </Link>
            <Link href='/enquire' className='btn btn-ghost btn-lg'>
              Visit the studio
            </Link>
          </div>
        </div>
        <Image
          src='/img/work/20.jpg'
          alt='A Monk Media One team member explaining a camera setup to three people'
          width={1280}
          height={622}
          priority
          sizes='(min-width: 1024px) 46vw, 92vw'
          className='aspect-[3/2] w-full rounded-2xl object-cover'
        />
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
        <SectionHead title='The studio at work' lead='Classes run at our studio on Shyamal Cross Road, beside live shoots and edits.' />
        <div className='mt-8 grid gap-5 sm:grid-cols-3'>
          {PHOTOS.map(([src, caption]) => (
            <figure key={src}>
              <Image src={src} alt='' width={1280} height={853} sizes='(min-width: 640px) 31vw, 92vw' className='aspect-[3/2] w-full rounded-2xl object-cover' />
              <figcaption className='text-ink-soft mt-3 text-sm'>{caption}</figcaption>
            </figure>
          ))}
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

      <ContactBand />
    </div>
  )
}
