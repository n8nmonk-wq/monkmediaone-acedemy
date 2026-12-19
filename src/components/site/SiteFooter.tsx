import Link from 'next/link'

import { ArrowUpRightIcon } from 'lucide-react'

import Brand from '@/components/site/Brand'
import { CONTACT, SOCIALS } from '@/components/site/data'

const head = 'label text-ink-faint mb-5'
const link = 'text-ink-soft hover:text-ink text-sm transition-colors duration-200'

export default function SiteFooter() {
  return (
    <footer className='border-line mt-24 border-t sm:mt-28'>
      <div className='mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1.3fr] md:gap-0'>
        <div className='md:pr-10'>
          <Brand />
          <p className='text-ink-soft mt-5 max-w-xs text-sm leading-relaxed'>
            The learning side of Monk Media One, a creative and technology studio in Ahmedabad since 2017.
          </p>
          <div className='mt-6 flex flex-wrap gap-2'>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} target='_blank' rel='noopener' className='chip bg-shade text-ink-soft hover:text-ink transition-colors duration-200'>
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className='grid grid-cols-2 gap-10 md:contents'>
          <div className='md:border-line md:border-l md:px-10'>
            <h2 className={head}>Academy</h2>
            <ul className='space-y-3'>
              {[
                { label: 'Courses', href: '/courses' },
                { label: 'Learning paths', href: '/paths' },
                { label: 'For schools', href: '/for-schools' },
                { label: 'About us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Register', href: '/register' },
                { label: 'Log in', href: '/login' }
              ].map(n => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className='md:border-line md:border-l md:px-10'>
            <h2 className={head}>Monk Media One</h2>
            <ul className='space-y-3'>
              {[
                ['Agency website', 'https://www.monkmediaone.com'],
                ['Our work', 'https://www.monkmediaone.in'],
                ['Tech services', 'https://www.monkmediaone.tech'],
                ['Careers', 'https://www.monkmediaone.com/careers']
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} target='_blank' rel='noopener' className={`${link} inline-flex items-center gap-1`}>
                    {label}
                    <ArrowUpRightIcon className='size-3.5' />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className='md:border-line md:border-l md:pl-10'>
          <h2 className={head}>Visit the studio</h2>
          <ul className='space-y-3'>
            <li>
              <a href={CONTACT.maps} target='_blank' rel='noopener' className={link}>
                {CONTACT.address}
              </a>
            </li>
            <li className='text-ink-soft text-sm'>{CONTACT.hours}</li>
            <li>
              <a href={CONTACT.phoneHref} className={link}>
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={link}>
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className='border-line border-t'>
        <div className='text-ink-faint mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 pr-24 text-xs sm:px-8'>
          <span>© {new Date().getFullYear()} Monk Media One. All rights reserved.</span>
          <span>academy.monkmediaone.tech</span>
        </div>
      </div>
    </footer>
  )
}
