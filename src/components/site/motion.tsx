'use client'

import { useEffect, useRef, useState } from 'react'

import { usePathname } from 'next/navigation'

/**
 * Turns on scroll reveal for every element with `data-reveal`.
 * Content stays visible without JS: the hiding CSS only applies under `.reveal-on`.
 */
export function RevealRoot() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('reveal-on')

    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    const watch = () => document.querySelectorAll('[data-reveal]:not([data-shown])').forEach(el => io.observe(el))

    watch()
    const mo = new MutationObserver(watch)

    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  return null
}

/** Hand-drawn double underline that draws itself in. Put it inside a `relative` inline span. */
export function Scribble({ className = '', color = 'var(--color-gold)', delay }: { className?: string; color?: string; delay?: string }) {
  return (
    <svg
      viewBox='0 0 200 16'
      preserveAspectRatio='none'
      aria-hidden='true'
      className={`scribble pointer-events-none absolute -bottom-2 -left-2 h-3.5 w-[calc(100%+1rem)] ${className}`}
      style={delay ? ({ '--scribble-delay': delay } as React.CSSProperties) : undefined}
    >
      <g fill='none' stroke={color} strokeWidth='2.4' strokeLinecap='round' vectorEffect='non-scaling-stroke'>
        <path pathLength={1} d='M3 8 C 55 3, 120 12, 197 6' />
        <path pathLength={1} d='M14 10 C 70 13, 130 8, 188 12' />
      </g>
    </svg>
  )
}

/** Counts up to `to` once it scrolls into view. */
export function CountUp({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const el = ref.current

    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1400)
          const eased = 1 - Math.pow(1 - t, 4)

          setValue(to * eased)
          if (t < 1) raf = requestAnimationFrame(tick)
        }

        setValue(0)
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )

    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return (
    <span ref={ref} className='tabular-nums'>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/** Splits a plain string into words that rise in one after another. */
export function RiseWords({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className='rise-word' style={{ '--i': i + start } as React.CSSProperties}>
            {w}
          </span>{' '}
        </span>
      ))}
    </>
  )
}
