'use client'

import { useEffect, useRef, useState } from 'react'

import Link from 'next/link'

import { MAKES } from '@/components/site/makes'
import Studio from '@/components/site/Studio'

const TURN = 5600

/** The first screen: what you learn to make here. It moves through the courses until the visitor picks one. */
export default function Opening({ courses }: { courses: { slug: string; title: string }[] }) {
  const shown = Object.keys(MAKES).flatMap(slug => courses.filter(c => c.slug === slug))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(false)
  const [held, setHeld] = useState(false)
  const slot = useRef<HTMLSpanElement>(null)
  const course = shown[i]
  const make = MAKES[course.slug]

  useEffect(() => {
    if (picked || held || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI(n => (n + 1) % shown.length), TURN)

    return () => clearTimeout(t)
  }, [i, picked, held, shown.length])

  // The word's space eases to its new width, so the sentence glides instead of jumping.
  useEffect(() => {
    const el = slot.current!
    const fit = () => (el.style.width = `${(el.firstElementChild as HTMLElement).offsetWidth}px`)

    fit()
    document.fonts.ready.then(fit)
    addEventListener('resize', fit)

    return () => removeEventListener('resize', fit)
  }, [i])

  return (
    <section className='opening'>
      <div className='wrap text-center'>
        <h1>
          <span className='sr-only'>Learn to make videos, logos, ads, 3D models and more</span>
          <span aria-hidden='true'>
            Learn to make{' '}
            <span ref={slot} className='opening-word'>
              <span key={course.slug}>
                {[...`${make.word}.`].map((l, n) => (
                  <span key={n} style={{ animationDelay: `${n * 35}ms` }}>
                    {l === ' ' ? '\u00a0' : l}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </h1>
        <p className='opening-says' key={course.slug}>
          {make.says}
        </p>
        <Link
          href={`/courses/${course.slug}`}
          className='btn btn-ink btn-lg'
          aria-label={`See the ${course.title} course`}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          See this course
        </Link>
      </div>
      <div className='opening-scene'>
        <Studio slug={course.slug} />
      </div>
      <ul className='wrap opening-list' aria-label='Courses'>
        {shown.map((c, n) => (
          <li key={c.slug}>
            <button
              type='button'
              aria-pressed={n === i}
              onClick={() => {
                setI(n)
                setPicked(true)
              }}
            >
              {c.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
