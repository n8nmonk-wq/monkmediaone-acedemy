'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

/** Counts up once when first seen and always finishes on the real figure, even if scrolling stops. */
export default function Count({ from, to, after = '' }: { from: number; to: number; after?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current

    if (!el) return

    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.dataset.run = 'true'
      seen.disconnect()
    })

    seen.observe(el)

    return () => seen.disconnect()
  }, [])

  return (
    <>
      <span className='sr-only'>
        {to}
        {after}
      </span>
      <span ref={ref} aria-hidden='true' className='count' style={{ '--from': from, '--to': to } as CSSProperties}>
        {after}
      </span>
    </>
  )
}
