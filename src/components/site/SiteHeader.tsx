'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ArrowRightIcon, SearchIcon } from 'lucide-react'

import Brand from '@/components/site/Brand'
import { NAV } from '@/components/site/data'

export default function SiteHeader() {
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  // The menu is only open for the path it was opened on, so navigating closes it.
  const open = openOn === pathname
  const toggle = () => setOpenOn(open ? null : pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-(--ease-quint) ${
        solid ? 'bg-white/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-white/0'
      }`}
    >
      <div className='mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8'>
        <div className='flex items-center gap-12'>
          <Brand />
          <nav aria-label='Main' className='hidden items-center gap-1 lg:flex'>
            {NAV.map(item => {
              const active = pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    active ? 'bg-shade text-ink font-medium' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className='flex items-center gap-2'>
          <form action='/courses' className='relative hidden md:block' role='search'>
            <SearchIcon className='text-ink-faint pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2' />
            <input
              name='q'
              placeholder='Search courses'
              aria-label='Search courses'
              className='bg-shade focus:ring-brand/25 h-10 w-56 rounded-full pr-4 pl-10 text-sm transition-[box-shadow,background-color] duration-200 outline-none placeholder:text-ink-faint focus:bg-white focus:ring-4'
            />
          </form>
          <Link href='/enquire' className='btn btn-ink hidden h-10 sm:inline-flex'>
            Enquire now
          </Link>
          <button
            type='button'
            className='bg-shade relative inline-flex size-10 items-center justify-center rounded-full lg:hidden'
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls='mobile-menu'
            onClick={toggle}
          >
            <span className={`bg-ink absolute h-[1.5px] w-4 rounded transition-transform duration-300 ease-(--ease-quint) ${open ? 'rotate-45' : '-translate-y-[3.5px]'}`} />
            <span className={`bg-ink absolute h-[1.5px] w-4 rounded transition-transform duration-300 ease-(--ease-quint) ${open ? '-rotate-45' : 'translate-y-[3.5px]'}`} />
          </button>
        </div>
      </div>

      <div id='mobile-menu' data-open={open} className='lg:hidden'>
        <div className='acc-body'>
          <div>
            <nav aria-label='Mobile' className='mx-auto flex max-w-7xl flex-col px-5 pt-1 pb-6'>
              <form action='/courses' role='search' className='relative pb-3 md:hidden'>
                <SearchIcon className='text-ink-faint pointer-events-none absolute top-[1.4rem] left-4 size-4 -translate-y-1/2' />
                <input name='q' placeholder='Search courses' aria-label='Search courses' className='bg-shade h-11 w-full rounded-full pr-4 pl-11 text-base outline-none' />
              </form>
              {NAV.map((item, i) => {
                const active = pathname.startsWith(item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
                    className={`border-line flex items-center justify-between border-b py-4 text-lg transition-[opacity,translate] duration-500 ease-(--ease-quint) ${
                      open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                    } ${active ? 'font-semibold' : ''}`}
                  >
                    {item.label}
                    {active ? <span className='bg-brand size-1.5 rounded-full' /> : <ArrowRightIcon className='text-ink-faint size-4' />}
                  </Link>
                )
              })}
              <Link href='/enquire' className='btn btn-ink btn-lg mt-5'>
                Enquire now
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
