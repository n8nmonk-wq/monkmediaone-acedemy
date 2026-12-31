'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'

import Poster from '@/components/site/Poster'

// How long each step stays: first try, then mark and fix four times. The last one stays for good.
const HOLD = [1900, 1500, 1000, 1500, 1200, 1500, 1100, 1400]
const LAST = HOLD.length

/** The first screen is the Academy at work: a first try, a mentor's marks, the finished poster. */
export default function Opening() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing || step === LAST) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setStep(still ? LAST : step + 1), still ? 0 : HOLD[step])

    return () => clearTimeout(t)
  }, [step, playing])

  const done = step === LAST

  return (
    <section className='wrap opening'>
      <div>
        <h1>
          <span data-on={done || step === 0}>You make it.</span>
          <span data-on={done || step % 2 === 1}>We mark it.</span>
          <span data-on={done || (step > 0 && step % 2 === 0)}>You get better.</span>
        </h1>
        <p className='mt-6 max-w-md text-lg leading-relaxed sm:text-xl'>
          Video, design, 3D, marketing and AI courses, taught in a working studio in Ahmedabad.
        </p>
        <Link href='/courses' className='btn btn-ink btn-lg mt-8'>
          Explore courses
        </Link>
      </div>
      <div>
        <Poster step={step} />
        <div className='mt-4 flex gap-6'>
          {(
            [
              ['First try', 0],
              ['After four notes', LAST]
            ] as const
          ).map(([label, to]) => (
            <button
              key={label}
              type='button'
              aria-pressed={step === to}
              className='text-ink-soft hover:text-ink aria-pressed:border-ink aria-pressed:text-ink border-b-2 border-transparent pb-1 font-medium transition-colors'
              onClick={() => {
                setPlaying(false)
                setStep(to)
              }}
            >
              {label}
            </button>
          ))}
          <button
            type='button'
            className='text-ink-soft hover:text-ink ml-auto pb-1 font-medium transition-colors'
            onClick={() => {
              setStep(0)
              setPlaying(true)
            }}
          >
            Play again
          </button>
        </div>
      </div>
    </section>
  )
}
