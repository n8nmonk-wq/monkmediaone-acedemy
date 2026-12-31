import Image from 'next/image'
import Link from 'next/link'

import {
  AwardIcon,
  BoxIcon,
  CameraIcon,
  ClapperboardIcon,
  MegaphoneIcon,
  MonitorPlayIcon,
  PenToolIcon,
  PhoneIcon,
  UserIcon,
  WorkflowIcon,
  type LucideIcon
} from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import { CONTACT } from '@/components/site/data'
import Faq from '@/components/site/Faq'
import { MENTORS } from '@/components/site/mentors'
import type { Motion } from '@/lib/types'

const ROLE_ICON: Record<string, LucideIcon> = {
  'Video Editor': ClapperboardIcon,
  Cinematographer: CameraIcon,
  '3D Animator': BoxIcon,
  'Brand & Graphic Designer': PenToolIcon,
  'Digital Marketing Strategist': MegaphoneIcon,
  'AI Automation Engineer': WorkflowIcon
}

/** Real studio, real people: one photo and the mentors by profession. */
export function Studio() {
  return (
    <section className='bg-ink text-white'>
      <div className='wrap band g12 items-center gap-y-12'>
        <div className='rise relative col-span-12 aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-7'>
          <Image src='/img/student.webp' alt='A student at a desk, seen on the screen of a studio camera' fill sizes='(min-width: 1024px) 56vw, 92vw' className='object-cover' />
        </div>
        <div className='rise col-span-12 lg:col-span-5 lg:pl-10 xl:pl-16'>
          <h2 className='t-title'>Taught by people who do the job.</h2>
          <ul className='mt-9 grid gap-x-6 gap-y-5 min-[420px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'>
            {MENTORS.map(({ role }) => {
              const Icon = ROLE_ICON[role] ?? UserIcon

              return (
                <li key={role} className='flex items-start gap-3 leading-snug sm:text-lg'>
                  <Icon className='text-gold mt-0.5 size-6 shrink-0' strokeWidth={1.5} aria-hidden='true' />
                  {role}
                </li>
              )
            })}
          </ul>
          <ul className='mt-9 grid gap-4 border-t border-white/15 pt-7 text-white/75'>
            <li className='flex gap-3'>
              <MonitorPlayIcon className='size-6 shrink-0' strokeWidth={1.5} aria-hidden='true' />
              Studio sessions use our workstations.
            </li>
            <li className='flex gap-3'>
              <AwardIcon className='size-6 shrink-0' strokeWidth={1.5} aria-hidden='true' />
              You get a certificate signed by your mentor.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

// Stand-ins for student work. When a piece arrives, add `src` and the picture takes the tile.
const WORK: { what: string; word: string; motion: Motion; tone?: string; box: string; src?: string }[] = [
  { what: 'Product ad reels', word: 'Reel', motion: 'crop', tone: 'gold', box: 'col-span-12 sm:col-span-6 lg:col-span-5' },
  { what: 'Short films', word: 'Film', motion: 'story', tone: 'ink', box: 'col-span-12 sm:col-span-6 lg:col-span-7' },
  { what: 'Brand kits', word: 'Logo', motion: 'stretch', box: 'col-span-12 sm:col-span-6 lg:col-span-4' },
  { what: '3D product shots', word: '3D', motion: 'depth', tone: 'blue', box: 'col-span-12 sm:col-span-6 lg:col-span-4' },
  { what: 'Social campaigns', word: 'Post', motion: 'grow', tone: 'coral', box: 'col-span-12 lg:col-span-4' }
]

export function Work() {
  return (
    <section className='wrap band'>
      <h2 className='t-title rise max-w-[12em]'>You leave with work to show.</h2>
      <ul className='g12 mt-10 lg:mt-14'>
        {WORK.map((w, i) => (
          <li key={w.what} className={`rise ${w.box}`}>
            <div className='tile tile-loop relative flex h-72 flex-col overflow-hidden rounded-2xl p-6 lg:h-[clamp(20rem,29vw,34rem)]' data-tone={w.tone} style={{ animationDelay: `${i * -0.9}s` }}>
              {w.src ? <Image src={w.src} alt={w.what} fill sizes='(min-width: 1024px) 50vw, 92vw' className='object-cover' /> : <CourseWord word={w.word} motion={w.motion} className='min-h-0 w-full flex-1' />}
              <h3 className='mt-3 text-xl'>{w.what}</h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Questions() {
  return (
    <section className='border-line border-t'>
      <div className='wrap band g12 gap-y-10'>
        <h2 className='t-title rise col-span-12 lg:col-span-5'>Before you join.</h2>
        <div className='col-span-12 lg:col-span-7'>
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
          <h2 className='t-title max-w-[10em]'>
            Tell us what you want to become.
          </h2>
          <p className='mt-5 max-w-md text-lg text-white/75'>We will send the course details, dates and fees.</p>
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
