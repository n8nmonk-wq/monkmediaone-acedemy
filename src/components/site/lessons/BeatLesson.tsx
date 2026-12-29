'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { PlayIcon } from 'lucide-react'

import { createStudio, fit, lightAt, type Shot } from '@/components/site/lessons/studio'

const BPM = 100
const BEAT = 60 / BPM
const BEATS = 16
const LENGTH = BEATS * BEAT

// The footage: one product filmed from eight positions. Each cut moves to the next.
const SHOTS: Shot[] = [
  { light: lightAt(-62, 2.2), soft: 0.85, eye: [0, 1.4, 6.4], aim: [0, 1.06, 0], zoom: 3 },
  { light: lightAt(55, 2.2), soft: 0.7, eye: [0.7, 0.95, 4.4], aim: [0.02, 0.72, 0], zoom: 6.2 },
  { light: lightAt(-125, 2.4), soft: 0.6, eye: [-2.4, 2.1, 4.6], aim: [0, 1.85, 0], zoom: 6.6, gain: 1.7 },
  { light: lightAt(70, 1.6), soft: 0.5, eye: [1.6, 0.5, 4.2], aim: [0, 1.25, 0], zoom: 3.1 },
  { light: lightAt(150, 2), soft: 0.5, eye: [0, 1.2, 5.4], aim: [0.7, 1.1, 0], zoom: 3.6, gain: 1.9 },
  { light: lightAt(-50, 2.6), soft: 0.9, eye: [-1.5, 1.2, 4], aim: [-0.1, 1.5, 0], zoom: 6 },
  { light: lightAt(-80, 3), soft: 0.75, eye: [0.4, 4.4, 4.2], aim: [0.2, 0.9, 0], zoom: 3.7 },
  { light: lightAt(-62, 2.2), soft: 0.85, eye: [0, 1.4, 6.4], aim: [0, 1.06, 0], zoom: 4.6 }
]

// A slow push towards the subject, so every shot is moving when you cut away from it.
const push = (s: Shot, t: number): Shot => ({
  ...s,
  eye: s.eye.map((e, i) => e + (s.aim[i] - e) * Math.min(t, 6) * 0.028) as Shot['eye']
})

type Hit = { t: number; kind: 'kick' | 'snare' | 'hat' }

const HITS: Hit[] = Array.from({ length: BEATS }, (_, b) => [
  { t: b * BEAT, kind: b % 2 ? 'snare' : 'kick' } as Hit,
  { t: (b + 0.5) * BEAT, kind: 'hat' } as Hit,
  ...(b % 4 === 2 ? [{ t: (b + 0.75) * BEAT, kind: 'kick' } as Hit] : [])
]).flat()

const LOUD = { kick: 1, snare: 0.75, hat: 0.28 }

const BARS = Array.from({ length: 160 }, (_, i) => {
  const t = (i / 160) * LENGTH

  const level = HITS.reduce(
    (m, h) => (t >= h.t - 0.02 ? Math.max(m, LOUD[h.kind] * Math.exp(-(t - h.t) * (h.kind === 'hat' ? 30 : 11))) : m),
    0
  )

  return 0.06 + level * 0.94
})

/** Plays the loop with plain oscillators and noise, so there is no audio file to download. */
function playLoop(ctx: AudioContext, start: number) {
  const out = ctx.createGain()
  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate)
  const data = noise.getChannelData(0)

  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  out.gain.value = 0.5
  out.connect(ctx.destination)

  const env = (t: number, peak: number, decay: number) => {
    const g = ctx.createGain()

    g.gain.setValueAtTime(peak, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + decay)
    g.connect(out)

    return g
  }

  for (const h of HITS) {
    const t = start + h.t

    if (h.kind === 'kick') {
      const o = ctx.createOscillator()

      o.frequency.setValueAtTime(130, t)
      o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
      o.connect(env(t, 1, 0.32))
      o.start(t)
      o.stop(t + 0.34)
    } else {
      const s = ctx.createBufferSource()
      const f = ctx.createBiquadFilter()

      s.buffer = noise
      f.type = h.kind === 'hat' ? 'highpass' : 'bandpass'
      f.frequency.value = h.kind === 'hat' ? 8000 : 1900
      s.connect(f).connect(env(t, h.kind === 'hat' ? 0.16 : 0.55, h.kind === 'hat' ? 0.05 : 0.17))
      s.start(t)
      s.stop(t + 0.25)
    }
  }

  // A low bass line under the drums.
  ;[55, 55, 65.4, 49].forEach((f, bar) =>
    [0, 1.5, 2.5].forEach(b => {
      const t = start + (bar * 4 + b) * BEAT
      const o = ctx.createOscillator()

      o.type = 'triangle'
      o.frequency.value = f
      o.connect(env(t, 0.5, 0.42))
      o.start(t)
      o.stop(t + 0.45)
    })
  )
}

const missOf = (t: number) => Math.abs(t - Math.round(t / BEAT) * BEAT)

/** Cut a short edit to music and see how close each cut landed to the beat. */
export default function BeatLesson() {
  const audio = useRef<{ ctx: AudioContext; start: number } | null>(null)
  const head = useRef<HTMLDivElement>(null)
  const monitor = useRef<HTMLCanvasElement>(null)
  const frame = useRef<ReturnType<typeof createStudio>>(null)
  const live = useRef<number[]>([])
  const [state, setState] = useState<'idle' | 'playing' | 'done'>('idle')
  const [cuts, setCuts] = useState<number[]>([])

  const stop = useCallback(() => {
    audio.current?.ctx.close()
    audio.current = null
  }, [])

  useEffect(() => stop, [stop])

  // The monitor shows the first shot until you press play.
  useEffect(() => {
    const el = monitor.current

    if (!el) return
    frame.current = createStudio(el)

    const ro = new ResizeObserver(() => {
      fit(el, 720)
      frame.current?.(push(SHOTS[live.current.length % SHOTS.length], 0))
    })

    ro.observe(el)

    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (state !== 'playing') return
    let raf = 0

    const tick = () => {
      const a = audio.current

      if (!a) return
      const t = a.ctx.currentTime - a.start

      if (head.current) head.current.style.left = `${Math.min(Math.max(t / LENGTH, 0), 1) * 100}%`
      frame.current?.(push(SHOTS[live.current.length % SHOTS.length], Math.max(t - (live.current.at(-1) ?? 0), 0)))

      if (t >= LENGTH) {
        stop()
        setState('done')
      } else raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(raf)
  }, [state, stop])

  const play = () => {
    stop()
    const ctx = new AudioContext()
    const start = ctx.currentTime + 0.25

    audio.current = { ctx, start }
    playLoop(ctx, start)
    live.current = []
    setCuts([])
    setState('playing')
  }

  const cut = () => {
    const a = audio.current

    if (!a) return

    // What you hear is slightly behind the clock; take that off before judging the cut.
    const t = a.ctx.currentTime - a.start - (a.ctx.outputLatency || a.ctx.baseLatency || 0)

    if (t > 0.1 && t < LENGTH && t - (live.current.at(-1) ?? 0) > 0.15) {
      live.current = [...live.current, t]
      setCuts(live.current)
    }
  }

  const n = cuts.length
  const average = n ? Math.round((cuts.reduce((s, t) => s + missOf(t), 0) / n) * 1000) : 0
  const edges = [0, ...cuts, LENGTH]

  const result = !n
    ? 'No cuts yet. Play it again and press Cut when you feel the beat.'
    : `${n} ${n === 1 ? 'cut' : 'cuts'}, on average ${average} ms from the beat. ${average < 60 ? 'An editor would keep that.' : 'Try again and tap your foot first.'}`

  return (
    <div className='grid gap-6 lg:grid-cols-[1fr_19rem] lg:gap-10 xl:grid-cols-[1fr_22rem]'>
      <div className='flex min-w-0 flex-col gap-6'>
        {/* The monitor. Pressing it cuts too. */}
        <button
          type='button'
          onPointerDown={state === 'playing' ? cut : undefined}
          onClick={state === 'playing' ? undefined : play}
          aria-label={state === 'playing' ? 'Cut to the next shot' : 'Play'}
          className='bg-ink group relative aspect-[4/3] w-full touch-manipulation overflow-hidden rounded-lg sm:aspect-[2.35]'
        >
          <canvas ref={monitor} className='absolute inset-0 size-full' aria-hidden='true' />
          {state !== 'playing' && (
            <span className='text-ink absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full bg-white transition-transform duration-300 group-hover:scale-105'>
              <PlayIcon className='size-7 translate-x-0.5 fill-current' />
            </span>
          )}
          <span className='num bg-white text-ink absolute right-3 bottom-3 rounded-md px-2.5 py-1 text-sm'>Shot {n + 1}</span>
        </button>

        {/* The timeline: shots above, music below. */}
        <div className='relative' aria-hidden='true'>
          <div className='flex h-9 gap-0.5'>
            {edges.slice(1).map((e, i) => (
              <div
                key={i}
                className={`h-full overflow-hidden rounded ${i % 2 ? 'bg-ink/45' : 'bg-ink'}`}
                style={{ width: `${((e - edges[i]) / LENGTH) * 100}%` }}
              />
            ))}
          </div>
          <div className='mt-1.5 flex h-14 items-center justify-between'>
            {BARS.map((h, i) => (
              <span key={i} className='bg-ink-faint w-[0.32%] rounded-full' style={{ height: `${h * 100}%` }} />
            ))}
          </div>
          {cuts.map(t => (
            <span
              key={t}
              className={`absolute inset-y-0 w-px ${missOf(t) < 0.06 ? 'bg-brand' : 'bg-coral'}`}
              style={{ left: `${(t / LENGTH) * 100}%` }}
            />
          ))}
          <div
            ref={head}
            className='bg-ink absolute -inset-y-2 left-0 w-0.5'
            style={{ opacity: state === 'idle' ? 0 : 1 }}
          />
        </div>
      </div>
      <div className='flex flex-col justify-between gap-6'>
        <p className='text-lg leading-relaxed'>
          Press play, then cut to the next camera angle every time the beat hits.
        </p>
        <div className='flex flex-col items-start gap-5'>
          <p aria-live='polite' className='min-h-24 leading-relaxed font-medium'>
            {state === 'done' && result}
          </p>
          {state === 'playing' ? (
            <button
              type='button'
              className='btn btn-ink min-w-32 touch-manipulation'
              onPointerDown={cut}
              onKeyDown={e => {
                if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                  e.preventDefault()
                  cut()
                }
              }}
            >
              Cut
            </button>
          ) : (
            <button type='button' className='btn btn-ink min-w-32' onClick={play}>
              {state === 'done' ? 'Play again' : 'Play with sound'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
