import Link from 'next/link'

import Brand from '@/components/site/Brand'
import { CONTACT, NAV, SOCIALS } from '@/components/site/data'
import { Stripes } from '@/components/site/Doodles'

export default function SiteFooter() {
  return (
    <footer className='relative overflow-hidden border-t border-black/5 bg-white'>
      <Stripes className='pointer-events-none absolute -top-6 -right-8 w-28 opacity-90 max-sm:w-20' />
      <div className='relative mx-auto grid max-w-7xl gap-10 px-4 py-14 max-md:grid-cols-2 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]'>
        <div className='max-md:col-span-2'>
          <Brand />
          <p className='text-ink-soft mt-4 max-w-xs text-sm leading-relaxed'>
            The learning side of Monk Media One, an award-winning creative and technology studio in Ahmedabad since 2017.
          </p>
          <div className='mt-5 flex flex-wrap gap-2'>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} target='_blank' rel='noopener' className='hover:border-ink rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium'>
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className='text-ink-soft mb-4 text-xs font-semibold tracking-[0.14em] uppercase'>Academy</h2>
          <ul className='space-y-2.5 text-sm'>
            {NAV.map(n => (
              <li key={n.href}>
                <Link href={n.href} className='hover:underline'>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href='/enquire' className='hover:underline'>
                Enquire
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className='text-ink-soft mb-4 text-xs font-semibold tracking-[0.14em] uppercase'>Monk Media One</h2>
          <ul className='space-y-2.5 text-sm'>
            <li>
              <a href='https://www.monkmediaone.com/' target='_blank' rel='noopener' className='hover:underline'>
                Agency website
              </a>
            </li>
            <li>
              <a href='https://monkmediaone.tech/' target='_blank' rel='noopener' className='hover:underline'>
                Monk Media One Tech
              </a>
            </li>
          </ul>
        </div>
        <div className='max-md:col-span-2'>
          <h2 className='text-ink-soft mb-4 text-xs font-semibold tracking-[0.14em] uppercase'>Visit the studio</h2>
          <ul className='space-y-2.5 text-sm'>
            <li>
              <a href={CONTACT.maps} target='_blank' rel='noopener' className='hover:underline'>
                {CONTACT.address}
              </a>
            </li>
            <li>{CONTACT.hours}</li>
            <li>
              <a href={CONTACT.phoneHref} className='hover:underline'>
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className='hover:underline'>
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className='text-ink-soft relative mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-black/5 px-4 py-5 pr-20 text-xs sm:px-6 sm:pr-24'>
        <span>© {new Date().getFullYear()} Monk Media One. All rights reserved.</span>
        <span>academy.monkmediaone.tech</span>
      </div>
    </footer>
  )
}
