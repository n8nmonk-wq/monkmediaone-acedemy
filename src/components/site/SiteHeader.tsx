'use client'

import { useState } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { MenuIcon, SearchIcon, XIcon } from 'lucide-react'

import Brand from '@/components/site/Brand'
import { NAV } from '@/components/site/data'

export default function SiteHeader() {
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)

  // The menu closes itself on navigation: it is only open for the path it was opened on.
  const open = openOn === pathname
  const setOpen = (fn: (v: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null)

  return (
    <header className='bg-cream/85 sticky top-0 z-50 border-b border-black/5 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6'>
        <div className='flex items-center gap-10'>
          <Brand />
          <nav aria-label='Main' className='hidden items-center gap-7 lg:flex'>
            {NAV.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${pathname.startsWith(item.href) ? 'text-ink font-semibold' : 'text-ink-soft hover:text-ink'}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className='flex items-center gap-2'>
          <form action='/courses' className='relative hidden md:block' role='search'>
            <SearchIcon className='text-ink-soft absolute top-1/2 left-3 size-4 -translate-y-1/2' />
            <input
              name='q'
              placeholder='Search courses'
              aria-label='Search courses'
              className='focus:border-gold focus:ring-gold/30 h-10 w-52 rounded-full border border-black/10 bg-white pr-4 pl-9 text-sm outline-none focus:ring-4'
            />
          </form>
          <Link
            href='/enquire'
            className='bg-ink hover:bg-ink/85 hidden h-10 items-center rounded-full px-5 text-sm font-semibold text-white transition-colors sm:inline-flex'
          >
            Enquire now
          </Link>
          <button
            type='button'
            className='inline-flex size-10 items-center justify-center rounded-full border border-black/10 bg-white lg:hidden'
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? <XIcon className='size-5' /> : <MenuIcon className='size-5' />}
          </button>
        </div>
      </div>

      {open && (
        <div className='border-t border-black/5 bg-white lg:hidden'>
          <nav aria-label='Mobile' className='mx-auto flex max-w-7xl flex-col px-4 py-2'>
            <form action='/courses' role='search' className='py-3 md:hidden'>
              <input
                name='q'
                placeholder='Search courses'
                aria-label='Search courses'
                className='h-11 w-full rounded-full border border-black/10 px-4 text-base outline-none'
              />
            </form>
            {NAV.map(item => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                className={`flex items-center justify-between border-b border-black/5 py-3.5 text-base ${pathname.startsWith(item.href) ? 'font-bold' : 'font-medium'}`}
              >
                {item.label}
                {pathname.startsWith(item.href) && <span className='bg-gold size-2 rounded-full' />}
              </Link>
            ))}
            <Link href='/enquire' className='bg-ink my-4 rounded-full py-3 text-center font-semibold text-white'>
              Enquire now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
