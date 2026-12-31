'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import Link from 'next/link'

import { ArrowRightIcon, BoxIcon, ClapperboardIcon, MegaphoneIcon, PenToolIcon } from 'lucide-react'

import Eyebrow from '@/components/site/Eyebrow'
import Slot, { type Tone } from '@/components/site/Slot'

const LOOK: Record<string, { icon: typeof BoxIcon; tone: Tone; shot: string }> = {
  editor: { icon: ClapperboardIcon, tone: 'gold', shot: 'Editor at the timeline' },
  marketer: { icon: MegaphoneIcon, tone: 'blue', shot: 'Planning a campaign' },
  '3d': { icon: BoxIcon, tone: 'coral', shot: 'Building a scene in Blender' },
  designer: { icon: PenToolIcon, tone: 'sand', shot: 'Designing a brand' }
}

export type Career = { id: string; label: string; short: string; weeks: number; steps: { slug: string; title: string; length: string }[] }

/** First screen: pick a career and see the courses that lead to it. */
export default function CareerHero({ careers }: { careers: Career[] }) {
  const [on, setOn] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const career = careers[on]
  const run = auto && !held

  useEffect(() => {
    if (!run || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setOn(n => (n + 1) % careers.length), 7000)

    return () => clearTimeout(t)
  }, [on, run, careers.length])

  const pick = (n: number) => {
    setAuto(false)
    setOn(n)
  }

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]

    if (!step) return
    e.preventDefault()
    const n = (on + step + careers.length) % careers.length

    pick(n)
    tabs.current[n]?.focus()
  }

  return (
    <section className='wrap pt-8 lg:pt-10'>
      <div className='g12 items-end gap-y-7'>
        <div className='col-span-12 lg:col-span-9'>
          <Eyebrow>Creative and AI courses in Ahmedabad</Eyebrow>
          <h1 className='t-display'>
            <span className='sr-only'>Become a video editor, digital marketer, 3D animator or brand designer</span>
            <span aria-hidden='true'>
              Become a
              <span className='career-word'>
                <b key={career.id}>{career.short}</b>
              </span>
            </span>
          </h1>
        </div>
        <div className='col-span-12 lg:col-span-3 lg:pb-3'>
          <p className='t-lead text-ink-soft max-w-md'>Learn in person, inside a working studio, from the people who do the job.</p>
          <div className='mt-6 flex flex-wrap gap-3'>
            <Link href='#courses' className='btn btn-ink btn-lg'>
              See all courses
            </Link>
          </div>
        </div>
      </div>

      <div
        className='g12 mt-10 rounded-[1.75rem] bg-[#f7f6f4] p-3 lg:mt-10 lg:p-4'
        onPointerEnter={e => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div role='tablist' aria-label='Careers' aria-orientation='vertical' className='col-span-12 grid grid-cols-2 gap-2 lg:col-span-3 lg:grid-cols-1' onKeyDown={onKey}>
          {careers.map((c, n) => {
            const Icon = LOOK[c.id].icon

            return (
              <button
                key={c.id}
                ref={el => {
                  tabs.current[n] = el
                }}
                type='button'
                role='tab'
                id={`career-${c.id}`}
                aria-selected={n === on}
                aria-controls='career-panel'
                tabIndex={n === on ? 0 : -1}
                data-run={run}
                onClick={() => pick(n)}
                className='career-tab text-ink-soft aria-selected:text-ink hover:text-ink flex gap-3 rounded-2xl p-4 text-left max-sm:flex-col lg:items-center lg:gap-4 lg:px-5'
              >
                <Icon className='size-6 shrink-0' strokeWidth={1.5} aria-hidden='true' />
                <span>
                  <span className='block text-base leading-snug font-semibold tracking-[-0.02em] lg:text-lg'>{c.label}</span>
                  <span className='mt-0.5 block text-sm'>{c.weeks} weeks</span>
                </span>
                <i aria-hidden='true' />
              </button>
            )
          })}
        </div>

        <div className='relative col-span-12 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] lg:col-span-6 lg:order-none lg:aspect-auto lg:min-h-[26rem] max-lg:order-last'>
          {careers.map((c, n) => (
            <div key={c.id} className='career-shot' data-on={n === on}>
              <Slot label={LOOK[c.id].shot} tone={LOOK[c.id].tone} crop={n} />
            </div>
          ))}
        </div>

        <div id='career-panel' role='tabpanel' aria-labelledby={`career-${career.id}`} className='col-span-12 flex flex-col p-3 lg:col-span-3 lg:p-5'>
          <h2 className='text-base !font-medium !tracking-normal'>Your courses</h2>
          <ol key={career.id} className='mt-3 mb-6 min-h-[20rem] lg:min-h-[22.5rem] xl:min-h-[19rem]'>
            {career.steps.map((s, n) => (
              <li key={s.slug} className='career-step border-line border-b' style={{ animationDelay: `${0.15 + n * 0.08}s` }}>
                <Link href={`/courses/${s.slug}`} className='group flex items-center gap-4 py-3.5'>
                  <span className='numeral num w-6' aria-hidden='true'>
                    {n + 1}
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block leading-snug font-semibold tracking-[-0.01em]'>{s.title}</span>
                    <span className='text-ink-soft text-sm'>{s.length}</span>
                  </span>
                  <ArrowRightIcon className='text-ink-faint group-hover:text-ink size-4 transition-[transform,color] duration-300 group-hover:translate-x-1' aria-hidden='true' />
                </Link>
              </li>
            ))}
          </ol>
          <Link href={`/enquire?path=${career.id}`} className='btn btn-ghost btn-lg mt-auto w-full'>
            Request details
          </Link>
        </div>
      </div>
    </section>
  )
}
