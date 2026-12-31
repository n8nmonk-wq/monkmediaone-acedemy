import type { CSSProperties } from 'react'

import Link from 'next/link'

import {
  ArrowRightIcon,
  AwardIcon,
  BoxIcon,
  CameraIcon,
  CheckIcon,
  ClapperboardIcon,
  MegaphoneIcon,
  MinusIcon,
  MonitorPlayIcon,
  PenToolIcon,
  PhoneIcon,
  UserIcon,
  WorkflowIcon,
  type LucideIcon
} from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import Eyebrow from '@/components/site/Eyebrow'
import Faq from '@/components/site/Faq'
import { MENTORS } from '@/components/site/mentors'
import Slot, { type Tone } from '@/components/site/Slot'

const SAY = 'Watch less. Make more. Every course ends with finished work that is yours to show.'

/** One sentence that fills in as it is scrolled through. */
export function Statement() {
  const words = SAY.split(' ')

  return (
    <section className='wrap band'>
      <p className='fill-text mx-auto max-w-[21em] text-center text-[clamp(1.75rem,4.1vw,3.75rem)] leading-[1.22] font-medium tracking-[-0.035em] text-balance'>
        {words.map((w, i) => (
          <span key={i} style={{ '--p': i / words.length } as CSSProperties}>
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}

const ROLE_ICON: Record<string, LucideIcon> = {
  'Video Editor': ClapperboardIcon,
  Cinematographer: CameraIcon,
  '3D Animator': BoxIcon,
  'Brand & Graphic Designer': PenToolIcon,
  'Digital Marketing Strategist': MegaphoneIcon,
  'AI Automation Engineer': WorkflowIcon
}

export function Studio() {
  return (
    <section className='bg-ink text-white'>
      <div className='wrap band'>
        <div className='g12 items-end gap-y-6'>
          <div className='rise col-span-12 lg:col-span-8'>
            <Eyebrow>The studio</Eyebrow>
            <h2 className='t-title'>
              Your classroom is <b>a working studio</b>
            </h2>
          </div>
          <p className='t-lead col-span-12 max-w-md text-white/70 lg:col-span-4'>Monk Media One has made films, ads and brands since 2017.</p>
        </div>
        <div className='g12 mt-10 lg:mt-14 lg:grid-rows-2'>
          <div className='rise relative col-span-12 aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-6 lg:row-span-2 lg:aspect-auto lg:min-h-[36rem]'>
            <Slot label='' src='/img/student.webp' alt='A student at a desk, seen on the screen of a studio camera' sizes='(min-width: 1024px) 56vw, 92vw' className='drift' />
          </div>
          <Link href='/about' className='card rise col-span-12 flex flex-col justify-between gap-10 rounded-2xl bg-[#2a2826] p-6 sm:p-8 lg:col-span-6'>
            <span className='grid gap-x-5 gap-y-4 min-[420px]:grid-cols-2'>
              {MENTORS.map(({ role }) => {
                const Icon = ROLE_ICON[role] ?? UserIcon

                return (
                  <span key={role} className='flex items-start gap-3 leading-snug'>
                    <Icon className='text-gold mt-0.5 size-5 shrink-0' strokeWidth={1.5} aria-hidden='true' />
                    {role}
                  </span>
                )
              })}
            </span>
            <span className='flex items-end justify-between gap-6'>
              <span>
                <span className='block text-[1.375rem] font-semibold tracking-[-0.02em]'>Taught by our own team</span>
                <span className='mt-2 block max-w-xs text-base text-white/70'>You learn from people who do this work every day.</span>
              </span>
              <span className='card-go text-ink grid size-11 shrink-0 place-items-center rounded-full bg-white'>
                <ArrowRightIcon className='size-5' strokeWidth={1.75} aria-hidden='true' />
              </span>
            </span>
          </Link>
          {(
            [
              [MonitorPlayIcon, 'Our equipment', 'Studio sessions use our workstations and cameras.', 'lg:col-span-3'],
              [AwardIcon, 'Signed certificate', 'From your mentor, with a record of what you finished.', 'lg:col-span-3']
            ] as const
          ).map(([Icon, title, text, span]) => (
            <div key={title} className={`rise col-span-12 flex flex-col justify-between gap-10 rounded-2xl bg-[#2a2826] p-6 sm:col-span-6 ${span}`}>
              <Icon className='text-gold size-8' strokeWidth={1.4} aria-hidden='true' />
              <div>
                <h3 className='text-xl'>{title}</h3>
                <p className='mt-2 text-base text-white/70'>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ROWS = [
  ['Feedback', 'You guess what is wrong', 'A mentor reviews your work'],
  ['Practice', 'You copy a tutorial', 'You make your own piece to a brief'],
  ['Place', 'Alone, at home', 'In a studio, beside the team'],
  ['At the end', 'A watch history', 'Finished work and a signed certificate']
]

export function Compare() {
  return (
    <section className='wrap band'>
      <div className='g12 gap-y-10'>
        <div className='rise col-span-12 lg:col-span-4'>
          <Eyebrow>Why in person</Eyebrow>
          <h2 className='t-title'>
            More than <b>watching videos</b>
          </h2>
        </div>
        <div className='rise col-span-12 lg:col-span-8'>
          <table className='w-full table-fixed border-separate border-spacing-0 text-left text-[0.95rem] sm:text-lg'>
            <colgroup>
              <col className='max-md:hidden md:w-[22%]' />
              <col className='w-[44%] md:w-[34%]' />
              <col />
            </colgroup>
            <thead>
              <tr>
                <td className='max-md:hidden' />
                <th scope='col' className='text-ink-soft p-4 font-medium sm:px-7 sm:py-6'>
                  Online videos
                </th>
                <th scope='col' className='border-gold rounded-t-2xl border-2 border-b-0 p-4 font-semibold sm:px-7 sm:py-6'>
                  Monk Academy
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([what, alone, here], i) => (
                <tr key={what}>
                  <th scope='row' className='border-line text-ink-soft border-t py-5 pr-4 align-top text-base font-normal max-md:hidden'>
                    {what}
                  </th>
                  <td className='border-line text-ink-soft border-t p-4 align-top sm:px-7 sm:py-5'>
                    <span className='flex gap-3'>
                      <MinusIcon className='mt-1 size-5 shrink-0 max-sm:hidden' strokeWidth={1.5} aria-hidden='true' />
                      {alone}
                    </span>
                  </td>
                  <td className={`border-x-gold border-t-line border-x-2 border-t p-4 align-top font-medium sm:px-7 sm:py-5 ${i === ROWS.length - 1 ? 'border-b-gold rounded-b-2xl border-b-2' : ''}`}>
                    <span className='flex gap-3'>
                      <CheckIcon className='mt-1 size-5 shrink-0' strokeWidth={2} aria-hidden='true' />
                      {here}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

const WORK: { label: string; kind: 'photo' | 'video'; tone: Tone; crop: number; box: string }[] = [
  { label: 'Product ad reel', kind: 'video', tone: 'gold', crop: 1, box: 'col-span-6 max-sm:row-span-2 sm:col-span-4 sm:row-span-2 lg:col-span-3' },
  { label: 'Short film', kind: 'video', tone: 'ink', crop: 4, box: 'col-span-6 sm:col-span-8 lg:col-span-6' },
  { label: 'Brand kit', kind: 'photo', tone: 'coral', crop: 2, box: 'col-span-6 sm:col-span-4 lg:col-span-3' },
  { label: '3D product shot', kind: 'photo', tone: 'blue', crop: 0, box: 'col-span-6 sm:col-span-4 lg:col-span-4' },
  { label: 'Social campaign', kind: 'photo', tone: 'sand', crop: 3, box: 'col-span-6 sm:col-span-12 lg:col-span-5' }
]

export function Work() {
  return (
    <section className='bg-[#faf9f8]'>
      <div className='wrap band'>
        <div className='rise mx-auto flex max-w-4xl flex-col items-center text-center'>
          <Eyebrow>Student work</Eyebrow>
          <h2 className='t-title'>
            You leave with <b>work to show</b>
          </h2>
        </div>
        <ul className='g12 mt-10 auto-rows-[10.5rem] sm:auto-rows-[15rem] lg:mt-14 lg:auto-rows-[clamp(15rem,21vw,26rem)]'>
          {WORK.map(w => (
            <li key={w.label} className={`rise relative overflow-hidden rounded-2xl ${w.box}`}>
              <Slot {...w} className='drift' />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Questions() {
  return (
    <section className='wrap band'>
      <div className='g12 gap-y-10'>
        <div className='rise col-span-12 lg:col-span-4'>
          <Eyebrow>Questions</Eyebrow>
          <h2 className='t-title'>
            Before <b>you join</b>
          </h2>
        </div>
        <div className='col-span-12 lg:col-span-8'>
          <Faq />
        </div>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className='wrap'>
      <div className='bg-ink relative overflow-hidden rounded-[1.75rem] text-white'>
        <svg viewBox='110 790 555 420' aria-hidden='true' className='pointer-events-none absolute top-1/2 right-[-6%] h-[125%] -translate-y-1/2 max-lg:hidden'>
          <path fill='#ffbd3f' d='M257.5 803 323 905 241 1141 122 1198Z' />
          <path fill='#f0af37' d='M291 855 323 905 241 1141 183 1169Z' />
          <path fill='#4468f7' d='M387.5 803 276 1125 353 1087 387.5 1198 422 1087 499 1125Z' />
          <path fill='#395aea' d='M387.5 803 499 1125 422 1087 387.5 1198Z' />
          <path fill='#ff5750' d='M517.5 803 452 905 534 1141 653 1198Z' />
          <path fill='#ee5148' d='M484 855 452 905 534 1141 592 1169Z' />
        </svg>
        <div className='relative px-6 py-14 sm:px-12 lg:px-16 lg:py-24'>
          <h2 className='t-title max-w-[13em]'>
            Tell us what you <b>want to become</b>
          </h2>
          <p className='t-lead mt-5 max-w-md text-white/75'>We will send the course details, dates and fees.</p>
          <div className='mt-9 flex flex-wrap gap-3'>
            <Link href='/enquire' className='btn btn-lg text-ink bg-white hover:bg-white/90'>
              Request details
            </Link>
            <a href={CONTACT.phoneHref} className='btn btn-lg text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.35)] hover:shadow-[inset_0_0_0_1px_#fff]'>
              <PhoneIcon className='size-4' aria-hidden='true' /> {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
