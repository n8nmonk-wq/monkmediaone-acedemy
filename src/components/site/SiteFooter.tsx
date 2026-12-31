import type { CSSProperties } from 'react'

import Link from 'next/link'

import { ArrowUpRightIcon } from 'lucide-react'

import { CONTACT, SOCIALS } from '@/components/site/data'
import Mark from '@/components/site/Mark'
import OpenNow from '@/components/site/OpenNow'

const ACADEMY = [
  ['Courses', '/courses'],
  ['Career paths', '/paths'],
  ['For schools', '/for-schools'],
  ['About us', '/about'],
  ['Blog', '/blog'],
  ['Register', '/register'],
  ['Log in', '/login']
]

const STUDIO = [
  ['Agency website', 'https://www.monkmediaone.com'],
  ['Our work', 'https://www.monkmediaone.in'],
  ['Tech services', 'https://www.monkmediaone.tech'],
  ['Careers', 'https://www.monkmediaone.com/careers']
]

const out = { target: '_blank', rel: 'noopener' }

/** Label that rolls over to a second copy of itself when pointed at. */
const Roll = ({ children }: { children: string }) => (
  <span className='roll' data-text={children}>
    <span>{children}</span>
  </span>
)

export default function SiteFooter() {
  return (
    <footer className='mt-24 overflow-clip sm:mt-32'>
      <div className='wrap'>
        <div className='line-in' />
        <div className='g12 gap-y-12 pt-12 pb-16 lg:pt-16 lg:pb-24'>
          <div className='col-span-12 lg:col-span-6'>
            <h2 className='sr-only'>Contact</h2>
            <p className='text-[clamp(1.375rem,6.6vw,1.75rem)] lg:text-[clamp(1.75rem,3.3vw,4rem)] leading-[1.15] font-semibold tracking-[-0.045em]'>
              <a href={CONTACT.phoneHref} className='draw-link'>
                {CONTACT.phone}
              </a>
              <br />
              <a href={`mailto:${CONTACT.email}`} className='draw-link'>
                {CONTACT.email}
              </a>
            </p>
            <OpenNow className='mt-8 text-base' />
            <a href={CONTACT.maps} {...out} className='text-ink-soft hover:text-ink mt-3 block max-w-sm text-base transition-colors duration-200'>
              {CONTACT.address}
            </a>
          </div>
          <nav aria-label='Academy' className='col-span-6 lg:col-span-2 lg:col-start-7'>
            <h2 className='sr-only'>Academy</h2>
            <ul className='grid gap-2.5 text-lg font-medium lg:max-xl:text-base'>
              {ACADEMY.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className='roll-link'>
                    <Roll>{label}</Roll>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label='Monk Media One' className='col-span-6 whitespace-nowrap lg:col-span-2'>
            <h2 className='sr-only'>Monk Media One</h2>
            <ul className='grid gap-2.5 text-lg font-medium lg:max-xl:text-base'>
              {STUDIO.map(([label, href]) => (
                <li key={href}>
                  <a href={href} {...out} className='roll-link'>
                    <Roll>{label}</Roll>
                    <ArrowUpRightIcon className='size-4' aria-hidden='true' />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label='Social' className='col-span-12 lg:col-span-2'>
            <h2 className='sr-only'>Social</h2>
            <ul className='grid gap-2.5 text-lg font-medium lg:max-xl:text-base lg:pl-2 max-lg:grid-cols-2 max-lg:gap-x-3'>
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a href={s.href} {...out} className='roll-link'>
                    <Roll>{s.label}</Roll>
                    <ArrowUpRightIcon className='size-4' aria-hidden='true' />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href='/' aria-label='Monk Academy home' className='sign'>
          <Mark className='see' />
          <span aria-hidden='true'>
            {[...'Monk Academy'].map((l, i) => (
              <span key={i} style={{ '--i': i } as CSSProperties}>
                {l === ' ' ? '\u00a0' : l}
              </span>
            ))}
          </span>
        </Link>
        <p className='text-ink-soft pt-10 pb-9 pr-20 text-sm'>© {new Date().getFullYear()} Monk Media One. All rights reserved.</p>
      </div>
    </footer>
  )
}
