'use client'

import { useEffect, useState } from 'react'

import { CONTACT } from '@/components/site/data'

/** Studio hours, with a live open or closed state worked out in Indian time (Mon to Sat, 10am to 7pm). */
export default function OpenNow({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const check = () => {
      const ist = new Date(Date.now() + 5.5 * 3600_000)

      setOpen(ist.getUTCDay() !== 0 && ist.getUTCHours() >= 10 && ist.getUTCHours() < 19)
    }

    check()
    const timer = setInterval(check, 60_000)

    return () => clearInterval(timer)
  }, [])

  return (
    <p className={`flex items-center gap-3 ${className}`}>
      <span className='pulse' data-on={open === true} aria-hidden='true' />
      <span>
        {open !== null && <span className='font-semibold'>{open ? 'Open now. ' : 'Closed now. '}</span>}
        {CONTACT.hours}
      </span>
    </p>
  )
}
