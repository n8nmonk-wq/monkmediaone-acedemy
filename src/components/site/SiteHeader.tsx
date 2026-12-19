'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'

import Brand from '@/components/site/Brand'
import { NAV } from '@/components/site/data'

export default function SiteHeader() {
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [who, setWho] = useState<string | null>(null)

  // The menu is only open for the path it was opened on, so navigating closes it.
  const open = openOn === pathname
  const toggle = () => setOpenOn(open ? null : pathname)

  // First name of a signed-in learner, from a small readable cookie: no request, pages stay static.
  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )mmo_who=([^;]*)/)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWho(m ? decodeURIComponent(m[1]) : null)
  }, [pathname])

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
        <div className='flex items-center gap-10'>
          <Brand />
          <nav aria-label='Main' className='hidden items-center gap-0.5 xl:flex'>
            {NAV.map(item => {
              const active = !item.external && pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link inline-flex items-center gap-1 rounded-full px-3 py-2 transition-colors duration-200 ${
                    active ? 'bg-shade text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                  {item.external && <ArrowUpRightIcon className='size-3.5 opacity-60' />}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className='flex items-center gap-2'>
          {who ? (
            <Link href='/account' className='btn btn-ink hidden h-10 sm:inline-flex'>
              <span className='bg-brand grid size-6 place-items-center rounded-full text-[0.7rem] font-semibold'>{who[0]?.toUpperCase()}</span>
              My account
            </Link>
          ) : (
            <>
              <Link href='/login' className='btn btn-ghost hidden h-10 sm:inline-flex'>
                Log in
              </Link>
              <Link href='/register' className='btn btn-ink hidden h-10 sm:inline-flex'>
                Register
              </Link>
            </>
          )}
          <button
            type='button'
            className='bg-shade relative inline-flex size-10 items-center justify-center rounded-full xl:hidden'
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

      <div id='mobile-menu' data-open={open} className='xl:hidden'>
        <div className='acc-body'>
          <div>
            <nav aria-label='Mobile' className='mx-auto flex max-w-7xl flex-col px-5 pt-1 pb-6'>
              {NAV.map((item, i) => {
                const active = !item.external && pathname.startsWith(item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                    aria-current={active ? 'page' : undefined}
                    style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
                    className={`border-line flex items-center justify-between border-b py-4 text-lg transition-[opacity,translate] duration-500 ease-(--ease-quint) ${
                      open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                    } ${active ? 'font-semibold' : ''}`}
                  >
                    {item.label}
                    {active ? <span className='bg-brand size-1.5 rounded-full' /> : item.external ? <ArrowUpRightIcon className='text-ink-faint size-4' /> : <ArrowRightIcon className='text-ink-faint size-4' />}
                  </Link>
                )
              })}
              {who ? (
                <Link href='/account' className='btn btn-ink btn-lg mt-5'>
                  My account
                </Link>
              ) : (
                <div className='mt-5 grid grid-cols-2 gap-3'>
                  <Link href='/login' className='btn btn-ghost btn-lg'>
                    Log in
                  </Link>
                  <Link href='/register' className='btn btn-ink btn-lg'>
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
