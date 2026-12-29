import { useId } from 'react'

// One word per course, and the word does what the course teaches.
// Motion follows --go (0 at rest, 1 when it acts), set on .tile in globals.css.
const T = { fontWeight: 700, letterSpacing: '-0.045em', fill: 'currentColor' } as const
const mid = { textAnchor: 'middle', x: 200 } as const

function Shoot() {
  return (
    <>
      <g className='w-tighten' fill='none' stroke='currentColor' strokeWidth='3'>
        <path d='M28 72V36H64M336 36H372V72M372 228V264H336M64 264H28V228' />
      </g>
      <circle cx='58' cy='66' r='6' className='fill-coral tile-blink' />
      <text x='72' y='71.5' style={{ ...T, fontWeight: 600, letterSpacing: 0 }} fontSize='16'>
        REC
      </text>
      <text {...mid} y='187' fontSize='112' style={T}>
        Shoot
      </text>
    </>
  )
}

function Cut() {
  const id = useId()

  return (
    <>
      <clipPath id={`${id}a`}>
        <rect x='0' y='-40' width='220' height='400' />
      </clipPath>
      <clipPath id={`${id}b`}>
        <rect x='220' y='-40' width='200' height='400' />
      </clipPath>
      {(['a', 'b'] as const).map(k => (
        <g key={k} className={`w-cut-${k}`}>
          <text {...mid} y='216' fontSize='190' style={T} clipPath={`url(#${id}${k})`}>
            Cut
          </text>
        </g>
      ))}
      <path d='M210 22H230V34L220 44L210 34Z' className='fill-gold' />
      <path d='M220 40V280' className='stroke-gold' strokeWidth='3' />
    </>
  )
}

function Frame() {
  const id = useId()

  return (
    <>
      <text {...mid} y='194' fontSize='128' style={T} opacity='0.16'>
        Frame
      </text>
      <clipPath id={id}>
        <rect x='128' y='22' width='144' height='256' rx='14' className='w-slide' />
      </clipPath>
      <rect x='128' y='22' width='144' height='256' rx='14' className='w-slide' fill='currentColor' />
      <g clipPath={`url(#${id})`}>
        <text {...mid} y='194' fontSize='128' style={{ ...T, fill: 'var(--tile)' }}>
          Frame
        </text>
      </g>
    </>
  )
}

function Build() {
  return (
    <>
      {[6, 5, 4, 3, 2, 1].map(i => (
        <text
          key={i}
          x='182'
          textAnchor='middle'
          y='212'
          fontSize='138'
          className='w-depth'
          style={{ ...T, fill: 'var(--tile)', '--i': i } as React.CSSProperties}
          stroke='currentColor'
          strokeWidth='1.5'
        >
          Build
        </text>
      ))}
      <text x='182' textAnchor='middle' y='212' fontSize='138' style={T}>
        Build
      </text>
    </>
  )
}

function Tell() {
  return (
    <>
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x={36 + i * 84} y='40' width='76' height='6' rx='3' fill='currentColor' opacity={i < 2 ? 1 : 0.2} />
      ))}
      <rect x={204} y='40' width='76' height='6' rx='3' fill='currentColor' className='w-fill' />
      <text {...mid} y='222' fontSize='178' style={T}>
        Tell
      </text>
    </>
  )
}

function Shape() {
  return (
    <g className='w-stretch'>
      <text {...mid} y='188' fontSize='106' style={T}>
        Shape
      </text>
      <g className='stroke-brand' strokeWidth='2.5' fill='var(--tile)'>
        <rect x='34' y='78' width='332' height='150' fill='none' />
        {[34, 200, 366].flatMap(x => [78, 153, 228].map(y => (x === 200 && y === 153 ? null : <rect key={`${x}${y}`} x={x - 6} y={y - 6} width='12' height='12' />)))}
      </g>
    </g>
  )
}

function Reach() {
  return (
    <text x='24' y='226' style={T} className='w-grow'>
      {[...'Reach'].map((l, i) => (
        <tspan key={i} fontSize={[62, 88, 118, 152, 194][i]}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

function Ask() {
  return (
    <>
      <rect x='26' y='62' width='348' height='176' rx='30' fill='none' stroke='currentColor' strokeWidth='3' />
      <text x='54' y='196' fontSize='134' style={T}>
        Ask
      </text>
      <rect x='300' y='92' width='7' height='116' rx='2' className='fill-gold tile-blink' />
    </>
  )
}

const WORDS: Record<string, () => React.JSX.Element> = {
  'studio-internship': Shoot,
  'ai-video-editing': Cut,
  'product-ad-reels': Frame,
  'blender-ai': Build,
  'mobile-storytelling': Tell,
  'design-brand-basics': Shape,
  'digital-marketing': Reach,
  'ai-tools-for-creators': Ask
}

/** Decorative: the course name always sits next to it as real text. */
export default function CourseWord({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const Word = WORDS[slug]

  return (
    <svg viewBox='0 0 400 300' className={className} aria-hidden='true'>
      {Word ? (
        <Word />
      ) : (
        <text {...mid} y='190' fontSize='110' style={T}>
          {title.split(' ')[0].slice(0, 6)}
        </text>
      )}
    </svg>
  )
}
