'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const WORD = [...'TRAVEL']

// How far each letter starts from its proper place, in em. The first and last letters stay fixed.
const START = [0, 0.1, -0.05, 0.13, -0.07, 0]
const LIMIT = 0.2

/** Space the letters by eye, then compare with the typeface designer's own spacing. */
export default function KerningLesson() {
  const box = useRef<HTMLDivElement>(null)
  const ruler = useRef<HTMLSpanElement>(null)
  const drag = useRef<{ i: number; x: number; from: number } | null>(null)
  const [size, setSize] = useState(0)
  const [home, setHome] = useState<number[]>([])
  const [off, setOff] = useState(START)
  const [checked, setChecked] = useState(false)

  // The browser lays the word out with the font's real kerning; those positions are the answer.
  const measure = useCallback(() => {
    const text = ruler.current?.firstChild

    if (!text || !box.current || !ruler.current) return
    const em = parseFloat(getComputedStyle(ruler.current).fontSize)
    const left = box.current.getBoundingClientRect().left
    const range = document.createRange()

    setSize(em)
    setHome(
      WORD.map((_, i) => {
        range.setStart(text, i)
        range.setEnd(text, i + 1)

        return range.getBoundingClientRect().left - left
      })
    )
  }, [])

  useEffect(() => {
    const ro = new ResizeObserver(measure)

    if (box.current) ro.observe(box.current)
    document.fonts.ready.then(measure)

    return () => ro.disconnect()
  }, [measure])

  const move = (i: number, v: number) => {
    setChecked(false)
    setOff(prev => prev.map((o, n) => (n === i ? Math.max(-LIMIT, Math.min(LIMIT, v)) : o)))
  }

  const miss = off.reduce((n, o) => n + Math.abs(o), 0) / (WORD.length - 2)
  const verdict = miss < 0.012 ? 'That is professional spacing.' : miss < 0.035 ? 'Close. One or two gaps still look uneven.' : 'The gaps are still uneven. Look at the space, not the letters.'

  return (
    <div className='flex h-full flex-col justify-between gap-8'>
      <p className='max-w-md text-lg leading-relaxed'>Drag the letters until every gap looks equal.</p>

      <div ref={box} className='relative flex h-[1.15em] w-full justify-center text-[clamp(3.6rem,18vw,17rem)] leading-[1.15] font-semibold tracking-normal select-none'>
        <span ref={ruler} aria-hidden='true' className={`transition-opacity duration-300 ${checked ? 'text-brand opacity-30' : 'opacity-0'}`} style={{ fontKerning: 'normal' }}>
          TRAVEL
        </span>
        {size > 0 &&
          WORD.map((l, i) => {
            const fixed = i === 0 || i === WORD.length - 1

            return (
              <span
                key={i}
                {...(fixed
                  ? { 'aria-hidden': true }
                  : {
                      role: 'slider',
                      tabIndex: 0,
                      'aria-label': `Position of letter ${l}`,
                      'aria-valuemin': -LIMIT * 100,
                      'aria-valuemax': LIMIT * 100,
                      'aria-valuenow': Math.round(off[i] * 100),
                      onKeyDown: e => {
                        const d = e.key === 'ArrowLeft' ? -0.01 : e.key === 'ArrowRight' ? 0.01 : 0

                        if (d) {
                          e.preventDefault()
                          move(i, off[i] + d)
                        }
                      },
                      onPointerDown: e => {
                        e.currentTarget.setPointerCapture(e.pointerId)
                        drag.current = { i, x: e.clientX, from: off[i] }
                      },
                      onPointerMove: e => {
                        const d = drag.current

                        if (d?.i === i) move(i, d.from + (e.clientX - d.x) / size)
                      },
                      onPointerUp: () => (drag.current = null),
                      onPointerCancel: () => (drag.current = null)
                    })}
                className={`absolute top-0 left-0 ${fixed ? 'text-ink-faint' : 'hover:text-brand focus-visible:text-brand cursor-ew-resize touch-none transition-colors duration-150 outline-none'}`}
                style={{ translate: `${home[i] + off[i] * size}px 0` }}
              >
                {l}
              </span>
            )
          })}
      </div>

      <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
        <button type='button' className='btn btn-ink' onClick={() => setChecked(true)}>
          Check my spacing
        </button>
        <button
          type='button'
          className='btn btn-ghost'
          onClick={() => {
            setOff(START)
            setChecked(false)
          }}
        >
          Start again
        </button>
        <p aria-live='polite' className='min-h-6 font-medium'>
          {checked && verdict}
        </p>
      </div>
    </div>
  )
}
