import { useId, type CSSProperties } from 'react'

import type { Motion } from '@/lib/types'

// A word that acts out what it says. Any word works with any motion: both are chosen in the admin.
// Movement follows --go (0 at rest, 1 when it acts), set on .tile in globals.css.
const T = { fontWeight: 700, letterSpacing: '-0.045em', fill: 'currentColor' } as const

// Approximate letter widths in the brand font, in em, so a word of any length fits its space.
const em = (l: string) => (/[iljI.,'!|]/.test(l) ? 0.27 : /[ftr ]/.test(l) ? 0.4 : /[mwMW]/.test(l) ? 0.88 : /[A-Z0-9&]/.test(l) ? 0.7 : 0.58)
const width = (word: string) => [...word].reduce((n, l) => n + em(l), 0)
const fit = (word: string, space: number, max: number) => Math.round(Math.min(max, space / width(word)))

/** Baseline that keeps a line of this size centred on y. */
const base = (y: number, size: number) => y + size * 0.35

type Draw = (p: { word: string }) => React.JSX.Element

const Record: Draw = ({ word }) => {
  const size = fit(word, 310, 112)

  return (
    <>
      <g className='w-tighten' fill='none' stroke='currentColor' strokeWidth='3'>
        <path d='M28 72V36H64M336 36H372V72M372 228V264H336M64 264H28V228' />
      </g>
      <circle cx='58' cy='66' r='6' className='fill-coral tile-blink' />
      <text x='72' y='71.5' style={{ ...T, fontWeight: 600, letterSpacing: 0 }} fontSize='16'>
        REC
      </text>
      <text x='200' textAnchor='middle' y={base(150, size)} fontSize={size} style={T}>
        {word}
      </text>
    </>
  )
}

const Cut: Draw = ({ word }) => {
  const id = useId()
  const size = fit(word, 350, 190)

  return (
    <>
      <clipPath id={`${id}a`}>
        <rect x='-40' y='-40' width='260' height='400' />
      </clipPath>
      <clipPath id={`${id}b`}>
        <rect x='220' y='-40' width='240' height='400' />
      </clipPath>
      {(['a', 'b'] as const).map(k => (
        <g key={k} className={`w-cut-${k}`}>
          <text x='200' textAnchor='middle' y={base(150, size)} fontSize={size} style={T} clipPath={`url(#${id}${k})`}>
            {word}
          </text>
        </g>
      ))}
      <path d='M210 22H230V34L220 44L210 34Z' className='fill-gold' />
      <path d='M220 40V280' className='stroke-gold' strokeWidth='3' />
    </>
  )
}

const Crop: Draw = ({ word }) => {
  const id = useId()
  const size = fit(word, 372, 150)
  const text = { x: 200, y: base(150, size), textAnchor: 'middle', fontSize: size } as const

  return (
    <>
      <text {...text} style={T} opacity='0.16'>
        {word}
      </text>
      <clipPath id={id}>
        <rect x='128' y='22' width='144' height='256' rx='14' className='w-slide' />
      </clipPath>
      <rect x='128' y='22' width='144' height='256' rx='14' className='w-slide' fill='currentColor' />
      <g clipPath={`url(#${id})`}>
        <text {...text} style={{ ...T, fill: 'var(--tile)' }}>
          {word}
        </text>
      </g>
    </>
  )
}

const Depth: Draw = ({ word }) => {
  const size = fit(word, 318, 150)
  const text = { x: 180, y: base(166, size), textAnchor: 'middle', fontSize: size } as const

  return (
    <>
      {[6, 5, 4, 3, 2, 1].map(i => (
        <text key={i} {...text} className='w-depth' style={{ ...T, fill: 'var(--tile)', '--i': i } as CSSProperties} stroke='currentColor' strokeWidth='1.5'>
          {word}
        </text>
      ))}
      <text {...text} style={T}>
        {word}
      </text>
    </>
  )
}

const Story: Draw = ({ word }) => {
  const size = fit(word, 340, 178)

  return (
    <>
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x={36 + i * 84} y='40' width='76' height='6' rx='3' fill='currentColor' opacity={i < 2 ? 1 : 0.2} />
      ))}
      <rect x='204' y='40' width='76' height='6' rx='3' fill='currentColor' className='w-fill' />
      <text x='200' textAnchor='middle' y={base(164, size)} fontSize={size} style={T}>
        {word}
      </text>
    </>
  )
}

const Stretch: Draw = ({ word }) => {
  const size = fit(word, 300, 120)

  return (
    <g className='w-stretch'>
      <text x='200' textAnchor='middle' y={base(151, size)} fontSize={size} style={T}>
        {word}
      </text>
      <g className='stroke-brand' strokeWidth='2.5' fill='var(--tile)'>
        <rect x='34' y='78' width='332' height='150' fill='none' />
        {[34, 200, 366].flatMap(x => [78, 153, 228].map(y => (x === 200 && y === 153 ? null : <rect key={`${x}${y}`} x={x - 6} y={y - 6} width='12' height='12' />)))}
      </g>
    </g>
  )
}

const Grow: Draw = ({ word }) => {
  const letters = [...word]
  const step = letters.map((_, i) => 0.32 + (0.68 * i) / Math.max(letters.length - 1, 1))
  const size = Math.min(210, 370 / letters.reduce((n, l, i) => n + em(l) * step[i], 0))

  return (
    <text x='200' textAnchor='middle' y='226' style={T} className='w-grow'>
      {letters.map((l, i) => (
        <tspan key={i} fontSize={Math.round(size * step[i])}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

const Type: Draw = ({ word }) => {
  const size = fit(word, 268, 134)

  return (
    <>
      <rect x='26' y='62' width='348' height='176' rx='30' fill='none' stroke='currentColor' strokeWidth='3' />
      <text x='54' y={base(150, size)} fontSize={size} style={T}>
        {word}
      </text>
      <rect x={Math.min(344, 64 + width(word) * size)} y='92' width='7' height='116' rx='2' className='fill-gold tile-blink' />
    </>
  )
}

const DRAW: { [M in Motion]: Draw } = { record: Record, cut: Cut, crop: Crop, depth: Depth, story: Story, stretch: Stretch, grow: Grow, type: Type }

/** Decorative: the course name always sits next to it as real text. */
export default function CourseWord({ word, motion, className }: { word: string; motion: Motion; className?: string }) {
  const Word = DRAW[motion]

  return (
    <svg viewBox='0 0 400 300' className={className} aria-hidden='true'>
      <Word word={word} />
    </svg>
  )
}
