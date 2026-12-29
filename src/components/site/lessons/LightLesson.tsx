'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { createStudio, fit, lightAt } from '@/components/site/lessons/studio'

const FIRST = { angle: 8, height: 1.5, soft: 0.1 }
const GOOD = { angle: -62, height: 2.2, soft: 0.85 }

type Setup = typeof FIRST

function comment({ angle, height, soft }: Setup) {
  if (Math.abs(angle) < 28) return 'The light is beside the camera, so the bottle looks flat.'
  if (soft < 0.35) return 'Good direction. A small light gives a hard shadow, so make it larger.'
  if (height < 1.4) return 'Soft and from the side. Raise it to shorten the shadow.'
  if (Math.abs(angle) > 115) return 'Dramatic from behind, but the label is lost.'

  return 'One long highlight, a soft shadow and a readable label. That is a product shot.'
}

/** Move one light around a product and watch the picture change. */
export default function LightLesson() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const draw = useRef<(() => void) | null>(null)
  const now = useRef<Setup>(FIRST)
  const anim = useRef(0)
  const grab = useRef<{ x: number; y: number; from: Setup } | null>(null)
  const [setup, setSetup] = useState<Setup>(FIRST)
  const [failed, setFailed] = useState(false)

  const apply = useCallback((s: Setup) => {
    now.current = s
    setSetup(s)
  }, [])

  useEffect(() => {
    const el = canvas.current
    const frame = el && createStudio(el)

    if (!el || !frame) {
      setFailed(true)

      return
    }

    let raf = 0
    let settle = 0

    const render = (width: number) => {
      const s = now.current

      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        fit(el, width)
        frame({ light: lightAt(s.angle, s.height), soft: s.soft, eye: [0, 1.4, 6.4], aim: [0, 1.06, 0], zoom: 4.1 })
      })
    }

    // Small while the light moves so it keeps up with the hand, then sharp once it stops.
    // Nothing is drawn while you read.
    draw.current = () => {
      render(560)
      clearTimeout(settle)
      settle = window.setTimeout(() => render(1300), 160)
    }

    const ro = new ResizeObserver(() => render(1300))

    ro.observe(el)

    return () => {
      ro.disconnect()
      clearTimeout(settle)
      cancelAnimationFrame(raf)
      cancelAnimationFrame(anim.current)
    }
  }, [])

  useEffect(() => draw.current?.(), [setup])

  const set = (part: Partial<Setup>) => {
    cancelAnimationFrame(anim.current)
    apply({ ...now.current, ...part })
  }

  const goTo = (to: Setup) => {
    const from = now.current
    const t0 = performance.now()
    const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1100

    cancelAnimationFrame(anim.current)

    const step = (t: number) => {
      const k = Math.min(Math.max((t - t0) / ms, 0), 1)
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2
      const mix = (a: number, b: number) => a + (b - a) * e

      apply({ angle: mix(from.angle, to.angle), height: mix(from.height, to.height), soft: mix(from.soft, to.soft) })
      if (k < 1) anim.current = requestAnimationFrame(step)
    }

    anim.current = requestAnimationFrame(step)
  }

  const sliders = [
    ['Direction', 'angle', -150, 150, 1],
    ['Height', 'height', 0.6, 3.4, 0.05],
    ['Size', 'soft', 0, 1, 0.01]
  ] as const

  if (failed)
    return (
      <p className='text-lg'>
        This lesson needs graphics support that your browser has switched off. The other two will work.
      </p>
    )

  return (
    <div className='grid h-full gap-6 lg:grid-cols-[1fr_19rem] lg:gap-10 xl:grid-cols-[1fr_22rem]'>
      <div className='relative aspect-[4/5] w-full overflow-hidden rounded-lg sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[30rem]'>
        <canvas
          ref={canvas}
          role='img'
          aria-label='A product photograph of a dark glass bottle, lit by one light you control'
          className='bg-ink absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing'
          onPointerDown={e => {
            e.currentTarget.setPointerCapture(e.pointerId)
            grab.current = { x: e.clientX, y: e.clientY, from: now.current }
          }}
          onPointerMove={e => {
            const g = grab.current

            if (!g) return
            const w = e.currentTarget.clientWidth

            set({
              angle: Math.max(-150, Math.min(150, g.from.angle + ((e.clientX - g.x) / w) * 200)),
              height: Math.max(0.6, Math.min(3.4, g.from.height - ((e.clientY - g.y) / w) * 5))
            })
          }}
          onPointerUp={() => (grab.current = null)}
          onPointerCancel={() => (grab.current = null)}
        />
      </div>
      <div className='flex flex-col justify-between gap-6'>
        <p className='text-lg leading-relaxed'>Drag across the picture to move the light around the bottle.</p>
        <div className='grid gap-5'>
          {sliders.map(([label, key, min, max, step]) => (
            <label key={key} className='grid gap-2 text-sm font-medium'>
              {label}
              <input
                type='range'
                min={min}
                max={max}
                step={step}
                value={setup[key]}
                onChange={e => set({ [key]: Number(e.target.value) })}
                className='accent-ink h-6 w-full cursor-pointer'
              />
            </label>
          ))}
        </div>
        <p className='min-h-20 leading-relaxed font-medium lg:min-h-24'>{comment(setup)}</p>
        <div className='flex flex-wrap gap-3'>
          <button type='button' className='btn btn-ink' onClick={() => goTo(GOOD)}>
            Show me a good setup
          </button>
          <button type='button' className='btn btn-ghost' onClick={() => goTo(FIRST)}>
            Start again
          </button>
        </div>
      </div>
    </div>
  )
}
