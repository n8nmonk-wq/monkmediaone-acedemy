import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon, PlayIcon, StarIcon } from 'lucide-react'

import { Sparkle, Stripes } from '@/components/site/Doodles'
import { CountUp, Scribble } from '@/components/site/motion'
import SectionHead from '@/components/site/SectionHead'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad making films, ads, brands and software since 2017.'
}

const STATS = [
  { to: 900, suffix: '+', label: 'Projects shipped', tone: 'bg-ink text-white', sub: 'text-white/60' },
  { to: 450, suffix: '+', label: 'Clients served', tone: 'bg-brand text-white', sub: 'text-white/70' },
  { to: 4.9, suffix: '★', decimals: 1, label: 'Google rating', tone: 'bg-gold-tint text-ink', sub: 'text-gold-ink' },
  { to: 10, suffix: '+', label: 'Years of client work', tone: 'bg-coral-tint text-ink', sub: 'text-coral-ink' }
]

const TIMELINE = [
  ['The assignment', 'GGIS, a school in Ahmedabad, asked its students to find real industry exposure in a field they cared about.'],
  ['He found us himself', 'One Grade 7 student loved video editing, researched who was doing it well, and applied to Monk Media One.'],
  ['Consent first', 'We took approval from his school and consent from his parents before he joined.'],
  ['Inside the studio', 'With a mentor beside him he learned AI-assisted editing, made a brand product ad reel and tried Blender + AI.'],
  ['On stage at Founders’ Flea', 'At the school’s public fair he presented his work and represented the studio.']
]

const DOTS = ['bg-gold', 'bg-brand', 'bg-coral', 'bg-gold', 'bg-brand']

const FAMILY = [
  {
    name: 'Monk Media One',
    what: 'The creative agency: video, marketing, design and brand strategy.',
    href: 'https://www.monkmediaone.com',
    img: '/img/work/social-media-marketing.webp',
    bar: 'bg-gold'
  },
  {
    name: 'Our work',
    what: 'The portfolio: films, campaigns and brands we have made for clients.',
    href: 'https://www.monkmediaone.in',
    img: '/img/work/8.webp',
    bar: 'bg-brand'
  },
  {
    name: 'Monk Media One Tech',
    what: 'AI automation, websites and software for businesses.',
    href: 'https://www.monkmediaone.tech',
    img: '/img/work/AiAutomation.webp',
    bar: 'bg-coral'
  }
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default function AboutPage() {
  return (
    <div className='flex flex-col gap-28 overflow-x-clip sm:gap-40'>
      {/* ================================ WHO WE ARE ================================ */}
      <section className='wrap pt-8 sm:pt-14'>
        <div className='grid items-center gap-14 lg:grid-cols-12 lg:gap-10'>
          <div className='lg:col-span-7'>
            <span className='fade-up label text-ink-soft inline-flex items-center gap-2' style={d(0)}>
              <span className='bg-brand size-1.5 rounded-full' /> About us
            </span>
            <h1 className='fade-up mt-6 text-[clamp(2.7rem,6.6vw,6rem)]' style={d(80)}>
              A working studio that{' '}
              <span className='relative inline-block'>
                <span className='accent'>also teaches.</span>
                <Scribble delay='0.7s' />
              </span>
            </h1>
            <p className='fade-up text-ink-soft mt-8 max-w-xl text-base leading-relaxed sm:text-[1.1rem]' style={d(240)}>
              Monk Media One Academy is the learning side of Monk Media One, a creative and technology studio in Ahmedabad. We have made
              films, ads, brands and software for clients since 2017, and we teach the same craft to students, career starters and
              professionals.
            </p>
            <div className='fade-up mt-9 flex flex-col gap-3 sm:flex-row' style={d(340)}>
              <Link href='/courses' className='btn btn-ink btn-lg'>
                See the courses <ArrowRightIcon className='nudge size-4' />
              </Link>
              <a href='#story' className='btn btn-ghost btn-lg'>
                How it started
              </a>
            </div>
          </div>

          {/* Photo stack with floating notes */}
          <div className='fade-up relative mx-auto w-full max-w-[32.5rem] lg:col-span-5' style={d(160)}>
            <div className='bg-gold-tint absolute -inset-4 -z-10 rotate-[-4deg] rounded-[2.5rem] sm:-inset-6' />
            <div className='relative aspect-[4/5] overflow-hidden rounded-[2rem]'>
              <Image src='/img/work/20.jpg' alt='A Monk Media One mentor setting up a shot in the studio' fill priority sizes='(min-width: 1024px) 520px, 90vw' className='object-cover' />
            </div>
            <Sparkle className='text-brand absolute -top-8 right-6 size-8' />

            <div className='float-y shadow-float absolute top-[12%] -left-3 rounded-2xl bg-white px-4 py-3 sm:-left-12'>
              <p className='label text-ink-faint'>Since</p>
              <p className='num text-3xl leading-none'>2017</p>
            </div>

            <div className='float-y-slow shadow-float absolute top-[44%] -right-3 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 sm:-right-10'>
              <StarIcon className='fill-gold text-gold size-5' />
              <div>
                <p className='text-sm leading-tight font-semibold'>4.9 on Google</p>
                <p className='text-ink-faint text-xs'>450+ clients</p>
              </div>
            </div>

            <div className='float-y shadow-float absolute right-6 -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-3 sm:right-auto sm:left-10'>
              <span className='bg-coral grid size-10 shrink-0 place-items-center rounded-xl text-white'>
                <MapPinIcon className='size-4.5' />
              </span>
              <div>
                <p className='text-sm leading-tight font-semibold'>Shyamal Cross Road</p>
                <p className='text-ink-faint text-xs'>Ahmedabad, Gujarat</p>
              </div>
            </div>
          </div>
        </div>

        {/* Numbers */}
        <dl className='mt-24 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={d(i * 80)}
              className={`${s.tone} flex flex-col justify-between gap-10 rounded-[1.75rem] p-6 transition-transform duration-500 ease-(--ease-quint) hover:-translate-y-1 sm:p-8`}
            >
              <dt className={`label ${s.sub}`}>{s.label}</dt>
              <dd className='num text-[2.6rem] leading-none sm:text-[3.6rem]'>
                <CountUp to={s.to} suffix={s.suffix} decimals={s.decimals} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ================================ HOW WE TEACH ================================ */}
      <section className='wrap'>
        <SectionHead
          eyebrow='How we teach'
          title={
            <>
              Brief, mentor, proof. <span className='accent'>The way client work runs.</span>
            </>
          }
          lead='Every course follows the loop our studio uses with brands: a real brief, a mentor who reviews every cut, and a finished piece at the end.'
        />

        <div className='relative mt-16'>
          {/* The line that joins the three steps */}
          <span className='border-line pointer-events-none absolute top-[1.35rem] right-[8%] left-[8%] hidden border-t-2 border-dashed lg:block' aria-hidden='true' />

          <ol className='grid gap-5 lg:grid-cols-3 lg:gap-6'>
            {/* 1. Brief */}
            <li data-reveal style={d(0)} className='flex flex-col'>
              <StepNode n='1' className='bg-gold text-ink' />
              <div className='shadow-soft-lg mt-6 flex flex-1 flex-col rounded-[1.75rem] bg-white p-7 sm:p-8'>
                <h3 className='text-xl'>Learn on a real brief</h3>
                <p className='text-ink-soft mt-2 mb-8 text-sm leading-relaxed'>
                  Projects are modelled on what brands send us, so you learn the standard a client expects, not just the buttons.
                </p>
                <div className='bg-shade mt-auto rounded-2xl p-4 text-sm'>
                  <div className='flex items-center justify-between'>
                    <span className='label text-ink-faint'>Brief #014</span>
                    <span className='chip bg-gold-tint text-gold-ink'>Due Friday</span>
                  </div>
                  <p className='mt-3 font-semibold'>Product reel for a skincare launch</p>
                  <ul className='text-ink-soft mt-3 grid gap-1.5 text-xs'>
                    {[
                      ['Format', '30 sec · 9:16'],
                      ['Hook', 'First 2 seconds'],
                      ['Deliver', 'Cut + captions']
                    ].map(([k, v]) => (
                      <li key={k} className='flex justify-between'>
                        <span>{k}</span>
                        <span className='text-ink'>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>

            {/* 2. Mentor */}
            <li data-reveal style={d(110)} className='flex flex-col'>
              <StepNode n='2' className='bg-brand text-white' />
              <div className='bg-brand mt-6 flex flex-1 flex-col rounded-[1.75rem] p-7 text-white sm:p-8'>
                <h3 className='text-xl'>A mentor who still ships</h3>
                <p className='mt-2 mb-8 text-sm leading-relaxed text-white/75'>
                  Everyone who teaches here edits, shoots, designs or builds for clients in the same week, and reviews your work like theirs.
                </p>
                <div className='mt-auto grid gap-2.5'>
                  {[
                    ['00:02', 'Strong hook. Hold the product a beat longer.'],
                    ['00:14', 'Cut on the beat, not on the word.'],
                    ['00:27', 'Approved. Export it for the portfolio.']
                  ].map(([t, note], i) => (
                    <div key={t} className={`flex items-start gap-3 rounded-2xl p-3 text-sm ${i === 2 ? 'text-ink bg-white' : 'bg-white/12'}`}>
                      <span className={`num shrink-0 text-xs leading-5 ${i === 2 ? 'text-brand' : 'text-white/60'}`}>{t}</span>
                      <span className='leading-snug'>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </li>

            {/* 3. Proof */}
            <li data-reveal style={d(220)} className='flex flex-col'>
              <StepNode n='3' className='bg-coral text-white' />
              <div className='bg-ink group mt-6 flex flex-1 flex-col overflow-hidden rounded-[1.75rem] p-7 text-white sm:p-8'>
                <h3 className='text-xl'>Leave with proof</h3>
                <p className='mt-2 text-sm leading-relaxed text-white/65'>
                  Every course ends in finished pieces you can show, reviewed the way client work is reviewed, plus a mentor-signed certificate.
                </p>
                <div className='relative mt-auto h-44 pt-8'>
                  {['/img/work/14.webp', '/img/work/1.webp', '/img/work/VideoStrategy.webp'].map((src, i) => (
                    <div
                      key={src}
                      className='absolute bottom-0 w-[48%] overflow-hidden rounded-xl border-4 border-white/10 transition-[rotate,translate] duration-700 ease-(--ease-quint) group-hover:-translate-y-2'
                      style={{ left: `${i * 26}%`, rotate: `${(i - 1) * 7}deg`, zIndex: i === 1 ? 2 : 1 }}
                    >
                      <div className='relative aspect-[4/3]'>
                        <Image src={src} alt='' fill sizes='220px' className='object-cover' />
                      </div>
                    </div>
                  ))}
                  <span className='bg-gold text-ink absolute top-0 right-0 z-10 grid size-11 place-items-center rounded-full'>
                    <PlayIcon className='fill-ink size-4' />
                  </span>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ================================ THE STUDIO ================================ */}
      <section className='wrap'>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <SectionHead
            eyebrow='The studio'
            title={
              <>
                You learn where <span className='accent'>client work happens</span>
              </>
            }
          />
          <p data-reveal className='text-ink-soft max-w-sm leading-relaxed'>
            Classes run out of the Monk Media One studio, beside live shoots, edits and launches.
          </p>
        </div>

        <div className='mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4'>
          <Photo src='/img/work/8.webp' alt='Monk Media One crew lighting a film set' cap='On set' className='col-span-2 row-span-2' delay={0} />
          <Photo src='/img/work/26.webp' alt='A creator meetup led by the team' cap='Creator meetups' delay={80} />
          <Photo src='/img/work/1.webp' alt='Camera monitor during an industrial shoot' cap='Industrial films' delay={160} />
          <Photo src='/img/work/14.webp' alt='Interview recording seen on a camera screen' cap='Interviews' delay={240} />
          <Link
            href='/enquire?interest=not-sure'
            data-reveal
            style={d(320)}
            className='bg-ink group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] p-6 text-white'
          >
            <Stripes className='absolute -top-4 -right-6 w-32 transition-transform duration-700 ease-(--ease-quint) group-hover:-translate-y-1.5' />
            <MapPinIcon className='text-gold size-6' />
            <div>
              <p className='text-lg font-semibold'>Visit the studio</p>
              <p className='mt-1 inline-flex items-center gap-1.5 text-sm text-white/65'>
                Book a walk-through <ArrowRightIcon className='size-4 transition-transform duration-200 group-hover:translate-x-1' />
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* ================================ HOW IT STARTED ================================ */}
      <section id='story' className='wrap scroll-mt-28'>
        <div className='grid gap-14 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <div className='lg:sticky lg:top-28'>
              <SectionHead
                eyebrow='How the Academy started'
                title={
                  <>
                    It started with <span className='accent'>one curious student</span>
                  </>
                }
              />
              <div className='mt-10 grid grid-cols-2 gap-3 pb-8'>
                {['founders-flea-gate', 'big-ideas'].map((f, i) => (
                  <div key={f} data-reveal style={d(i * 90)} className={`shadow-soft overflow-hidden rounded-2xl bg-white p-1.5 ${i ? 'translate-y-8 rotate-2' : '-rotate-2'}`}>
                    <Image src={`/img/event/${f}.webp`} alt='' width={480} height={480} className='aspect-square w-full rounded-xl object-cover' />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ol className='timeline relative lg:col-span-7 lg:pt-4'>
            <span className='bg-line absolute top-6 bottom-12 left-[1.2rem] w-0.5' aria-hidden='true' />
            <span className='timeline-fill bg-ink absolute top-6 bottom-12 left-[1.2rem] w-0.5' aria-hidden='true' />
            {TIMELINE.map(([t, text], i) => (
              <li key={t} data-reveal style={d(i * 60)} className='relative grid grid-cols-[2.75rem_1fr] gap-3 pb-5 sm:gap-5'>
                <span className={`${DOTS[i]} relative z-10 mt-6 ml-2.5 size-4 rounded-full ring-[6px] ring-white`} />
                <div className='shadow-soft hover:shadow-soft-lg rounded-[1.5rem] bg-white p-6 transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 sm:p-7'>
                  <span className='num text-ink-faint text-sm'>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className='mt-1.5 text-lg'>{t}</h3>
                  <p className='text-ink-soft mt-1.5 text-sm leading-relaxed'>{text}</p>
                </div>
              </li>
            ))}
            <li data-reveal className='relative grid grid-cols-[2.75rem_1fr] gap-3 sm:gap-5'>
              <span className='bg-ink relative z-10 mt-7 ml-1 grid size-7 place-items-center rounded-full text-white ring-[6px] ring-white'>
                <Sparkle className='size-3.5' />
              </span>
              <div className='bg-ink relative overflow-hidden rounded-[1.5rem] p-7 text-white sm:p-9'>
                <Stripes className='absolute -right-8 -bottom-6 w-40 opacity-80' />
                <span className='label text-gold'>Then</span>
                <h3 className='mt-2 text-2xl'>The Academy opened</h3>
                <p className='relative mt-2 max-w-md text-sm leading-relaxed text-white/70'>
                  If a short internship could do that, structured courses could do more. So we opened the studio to learners of every level.
                </p>
              </div>
            </li>
          </ol>
        </div>

        <figure data-reveal className='bg-shade relative mt-24 overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-16 sm:py-20'>
          <span className='num text-gold pointer-events-none absolute top-0 left-6 text-[8rem] leading-none select-none sm:text-[12rem]' aria-hidden='true'>
            &ldquo;
          </span>
          <blockquote className='relative mx-auto max-w-4xl text-[clamp(1.4rem,3vw,2.3rem)] leading-[1.3] font-light tracking-[-0.03em]'>
            The company used modern technology &amp; creativity to deliver the work to the clients while keeping the same human touch with
            some icing of originality.
          </blockquote>
          <figcaption className='text-ink-soft mt-6 text-sm'>
            <span className='text-ink font-semibold'>Studio intern, GGIS</span> · from his handwritten reflection
          </figcaption>
        </figure>
      </section>

      {/* ================================ THE FAMILY ================================ */}
      <section className='wrap'>
        <SectionHead
          center
          eyebrow='Monk Media One'
          title={
            <>
              One studio, <span className='accent'>three ways to work with us</span>
            </>
          }
          lead='The Academy sits beside our agency, our portfolio and our tech team. Same people, same standards.'
        />
        <div className='mt-14 grid gap-5 md:grid-cols-3'>
          {FAMILY.map((f, i) => (
            <a
              key={f.name}
              href={f.href}
              target='_blank'
              rel='noopener'
              data-reveal
              style={d(i * 90)}
              className='group shadow-soft hover:shadow-float flex flex-col overflow-hidden rounded-[1.75rem] bg-white transition-[box-shadow,translate] duration-500 ease-(--ease-quint) hover:-translate-y-1.5'
            >
              <div className='bg-shade relative aspect-[16/10] overflow-hidden'>
                <Image src={f.img} alt='' fill sizes='(min-width: 768px) 33vw, 100vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.05]' />
                <span className={`${f.bar} absolute inset-x-0 bottom-0 h-1.5`} />
              </div>
              <div className='flex flex-1 flex-col justify-between gap-8 p-7'>
                <div>
                  <h3 className='text-xl'>{f.name}</h3>
                  <p className='text-ink-soft mt-2 text-sm leading-relaxed'>{f.what}</p>
                </div>
                <span className='nav-link text-ink inline-flex items-center gap-1.5'>
                  {f.href.replace('https://www.', '')}
                  <ArrowUpRightIcon className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ================================ CTA ================================ */}
      <section className='wrap'>
        <div data-reveal className='bg-ink relative overflow-hidden rounded-[2rem] px-6 py-16 text-white sm:px-16 sm:py-20'>
          <Stripes className='pointer-events-none absolute -top-6 -right-10 w-48 sm:w-72' />
          <div className='relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]'>
            <h2 className='max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]'>
              Learn the craft from <span className='accent text-gold'>the people doing it.</span>
            </h2>
            <div className='flex flex-col gap-3 sm:flex-row lg:justify-end'>
              <Link href='/register' className='btn btn-lg text-ink bg-white hover:bg-white/90'>
                Create your account <ArrowRightIcon className='nudge size-4' />
              </Link>
              <Link href='/enquire' className='btn btn-lg text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)] hover:shadow-[inset_0_0_0_1px_#fff]'>
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function StepNode({ n, className }: { n: string; className: string }) {
  return <span className={`${className} num relative z-10 grid size-11 place-items-center rounded-full text-base ring-8 ring-white`}>{n}</span>
}

function Photo({ src, alt, cap, className = '', delay }: { src: string; alt: string; cap: string; className?: string; delay: number }) {
  return (
    <figure data-reveal style={d(delay)} className={`bg-shade group relative overflow-hidden rounded-[1.5rem] ${className}`}>
      <Image src={src} alt={alt} fill sizes='(min-width: 1024px) 50vw, 100vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.05]' />
      <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent' />
      <figcaption className='absolute bottom-4 left-4 text-sm font-semibold text-white'>{cap}</figcaption>
    </figure>
  )
}
