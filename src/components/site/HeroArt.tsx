import type { CSSProperties, ReactNode } from 'react'

// Flat vectors in the logo's colours. Each one moves with --go (0 to 1).
// With `at` it sits beside a headline word, sized in em, and arrives at that second.
// Without it, size comes from className and --go from a parent (.act, .see or .tile-loop in globals.css).
const C = { gold: '#fdbd4b', goldDark: '#eca52b', blue: '#526fff', blueDark: '#3a55dd', coral: '#ff6b64', coralDark: '#e84f49', ink: '#1b1a18' }

type Props = { at?: number; className?: string }

function Art({ at, className = '', children }: Props & { children: ReactNode }) {
  return (
    <svg viewBox='0 0 120 120' aria-hidden='true' className={at === undefined ? `overflow-visible ${className}` : 'ha'} style={at === undefined ? undefined : ({ '--at': `${at}s` } as CSSProperties)}>
      {children}
    </svg>
  )
}

const from = (x: number, y: number) => ({ '--x': x, '--y': y }) as CSSProperties

/** Clapperboard: the arm snaps open. */
export function VideoArt(p: Props) {
  return (
    <Art {...p}>
      <rect x='8' y='50' width='104' height='64' rx='11' fill={C.blue} />
      <path d='M8 92H112V103A11 11 0 0 1 101 114H19A11 11 0 0 1 8 103Z' fill={C.blueDark} />
      <circle cx='60' cy='82' r='19' fill='#fff' />
      <path d='M54.5 72.5V91.5L70 82Z' fill={C.coral} strokeLinejoin='round' stroke={C.coral} strokeWidth='3' />
      <g className='ha-clap'>
        <clipPath id='clap'>
          <rect x='8' y='29' width='104' height='21' rx='6' />
        </clipPath>
        <g clipPath='url(#clap)'>
          <rect x='8' y='29' width='104' height='21' fill={C.ink} />
          {[18, 48, 78, 108].map(x => (
            <path key={x} d={`M${x} 29H${x + 15}L${x + 3} 50H${x - 12}Z`} fill={C.gold} />
          ))}
        </g>
      </g>
      <circle cx='17' cy='49' r='4.5' fill='#fff' />
    </Art>
  )
}

/** Pen tool: the nib draws a curve. */
export function DesignArt(p: Props) {
  return (
    <Art {...p}>
      <path d='M24 98C30 40 -2 26 26 14' fill='none' stroke={C.gold} strokeWidth='9' strokeLinecap='round' pathLength='1' className='ha-draw' />
      <path d='M24 98C52 122 96 116 106 84' fill='none' stroke={C.gold} strokeWidth='9' strokeLinecap='round' pathLength='1' className='ha-draw' />
      {[
        [26, 14],
        [106, 84]
      ].map(([x, y]) => (
        <rect key={x} x={x - 8} y={y - 8} width='16' height='16' rx='3' fill='#fff' stroke={C.blue} strokeWidth='5' />
      ))}
      <g className='ha-pen'>
        <g transform='translate(24 98) rotate(43)'>
          <path d='M0 0L-23 -37C-25 -56 -12 -64 -12 -74H12C12 -64 25 -56 23 -37Z' fill={C.coral} />
          <path d='M0 0L23 -37C25 -56 12 -64 12 -74H0Z' fill={C.coralDark} />
          <path d='M0 -4V-34' stroke='#fff' strokeWidth='4' />
          <circle cy='-40' r='6.5' fill='#fff' />
          <rect x='-17' y='-91' width='34' height='17' rx='5' fill={C.blue} />
          <path d='M0 -91H12A5 5 0 0 1 17 -86V-79A5 5 0 0 1 12 -74H0Z' fill={C.blueDark} />
        </g>
      </g>
    </Art>
  )
}

/** Cube: three faces come together. */
export function CubeArt(p: Props) {
  return (
    <Art {...p}>
      <g strokeWidth='5' strokeLinejoin='round'>
        <path className='ha-face' style={from(0, -18)} d='M60 9L103 33L60 57L17 33Z' fill={C.gold} stroke={C.gold} />
        <path className='ha-face' style={from(-16, 10)} d='M14 41L56 64.500V112L14 88Z' fill={C.blue} stroke={C.blue} />
        <path className='ha-face' style={from(16, 10)} d='M106 41L64 64.500V112L106 88Z' fill={C.coral} stroke={C.coral} />
      </g>
      <path className='ha-face' style={from(0, -18)} d='M60 22L80 33L60 44L40 33Z' fill='#fff' opacity='.55' />
    </Art>
  )
}

/** Megaphone: the message goes out. */
export function MarketingArt(p: Props) {
  return (
    <Art {...p}>
      <g transform='rotate(-14 60 64)'>
        <path d='M30 78L37 108A6 6 0 0 0 43 113H51A5 5 0 0 0 56 107L51 78Z' fill={C.blueDark} />
        <path d='M28 45L78 22V104L28 81Z' fill={C.gold} />
        <path d='M28 63H78V104L28 81Z' fill={C.goldDark} />
        <path d='M30 45H20A14 14 0 0 0 6 59V67A14 14 0 0 0 20 81H30Z' fill={C.blue} />
        <rect x='74' y='15' width='13' height='96' rx='6.5' fill={C.coral} />
        <g fill='none' stroke={C.coral} strokeWidth='6.5' strokeLinecap='round' className='ha-waves'>
          <path d='M97 63H113' />
          <path d='M96 42L109 33' />
          <path d='M96 84L109 93' />
        </g>
      </g>
    </Art>
  )
}

/** People of three kinds, side by side. */
export function PeopleArt(p: Props) {
  return (
    <Art {...p}>
      {[
        [26, 34, C.gold, C.goldDark, 26],
        [94, 34, C.coral, C.coralDark, 40],
        [60, 24, C.blue, C.blueDark, 14]
      ].map(([x, y, c, d, off]) => (
        <g key={x as number} className='ha-face' style={from(0, off as number)}>
          <path d={`M${(x as number) - 24} 112V${(y as number) + 46}a24 24 0 0 1 48 0V112Z`} fill={c as string} stroke='#fff' strokeWidth='4' />
          <circle cx={x as number} cy={y as number} r='15' fill={d as string} stroke='#fff' strokeWidth='4' />
        </g>
      ))}
    </Art>
  )
}

/** Laptop that opens, with a phone beside it. */
export function LaptopArt(p: Props) {
  return (
    <Art {...p}>
      <g className='ha-lid'>
        <rect x='16' y='22' width='82' height='64' rx='8' fill={C.ink} />
        <rect x='22' y='28' width='70' height='52' rx='3' fill={C.blue} />
        <path d='M50 42V66L70 54Z' fill='#fff' stroke='#fff' strokeWidth='3' strokeLinejoin='round' />
      </g>
      <path d='M4 86H110L104 97A5 5 0 0 1 99 100H15A5 5 0 0 1 10 97Z' fill={C.gold} />
      <g className='ha-face' style={from(14, 0)}>
        <rect x='86' y='52' width='30' height='54' rx='7' fill={C.coral} stroke='#fff' strokeWidth='4' />
        <path d='M97 98H105' stroke='#fff' strokeWidth='3' strokeLinecap='round' />
      </g>
    </Art>
  )
}

/** Crossing roads with a pin dropped on them. */
export function PinArt(p: Props) {
  return (
    <Art {...p}>
      <g fill='none' strokeLinecap='round'>
        <path d='M8 104L112 72M22 66L98 114' stroke={C.gold} strokeWidth='13' pathLength='1' className='ha-draw' />
      </g>
      <ellipse cx='60' cy='89' rx='13' ry='5' fill={C.ink} opacity='.25' className='ha-pop-in' style={{ transformOrigin: '60px 89px' }} />
      <g className='ha-face' style={from(0, -46)}>
        <path d='M60 88C40 62 32 52 32 36A28 28 0 0 1 88 36C88 52 80 62 60 88Z' fill={C.coral} />
        <path d='M60 88C80 62 88 52 88 36A28 28 0 0 0 60 8Z' fill={C.coralDark} />
        <circle cx='60' cy='36' r='11' fill='#fff' />
      </g>
    </Art>
  )
}

/** A form being signed. */
export function SignArt(p: Props) {
  return (
    <Art {...p}>
      <rect x='16' y='8' width='74' height='104' rx='9' fill={C.blue} />
      <path d='M66 8H81A9 9 0 0 1 90 17V32Z' fill={C.blueDark} />
      <path d='M30 34H56M30 48H76M30 62H76' stroke='#fff' strokeWidth='5' strokeLinecap='round' opacity='.6' />
      <path d='M30 92C36 74 42 78 40 90S52 80 54 86S62 92 72 84' fill='none' stroke='#fff' strokeWidth='5' strokeLinecap='round' pathLength='1' className='ha-draw' />
      <g style={from(-38, 10)} className='ha-face'>
        <path d='M74 84L78 69L104 34L115 42L89 77Z' fill={C.gold} />
        <path d='M74 84L78 69L89 77Z' fill={C.ink} />
        <path d='M99 41L104 34A5 5 0 0 1 111 33L114 35A5 5 0 0 1 115 42L110 49Z' fill={C.coral} />
      </g>
    </Art>
  )
}

/** Fee tag, swinging to rest. */
export function TagArt(p: Props) {
  return (
    <Art {...p}>
      <path d='M60 4V30' stroke={C.ink} strokeWidth='4' strokeLinecap='round' />
      <g className='ha-swing' style={{ transformOrigin: '60px 8px' }}>
        <path d='M60 16L92 42A8 8 0 0 1 95 48V106A8 8 0 0 1 87 114H33A8 8 0 0 1 25 106V48A8 8 0 0 1 28 42Z' fill={C.gold} />
        <path d='M60 16L92 42A8 8 0 0 1 95 48V106A8 8 0 0 1 87 114H60Z' fill={C.goldDark} />
        <circle cx='60' cy='35' r='6' fill='#fff' />
        <path d='M46 57H74M46 69H74M46 57H54A12 12 0 0 1 54 81H46L66 101' fill='none' stroke={C.ink} strokeWidth='6' strokeLinecap='round' strokeLinejoin='round' />
      </g>
    </Art>
  )
}

/** Certificate rosette: ribbons drop, then the tick is drawn. */
export function AwardArt(p: Props) {
  return (
    <Art {...p}>
      <g className='ha-face' style={from(0, -34)}>
        <path d='M36 62L24 114L43 105L55 118L62 74Z' fill={C.blue} />
        <path d='M84 62L96 114L77 105L65 118L58 74Z' fill={C.blueDark} />
      </g>
      <g className='ha-turn' style={{ transformOrigin: '60px 44px' }}>
        {[0, 30, 60].map(r => (
          <rect key={r} x='28' y='12' width='64' height='64' rx='12' fill={C.gold} transform={`rotate(${r} 60 44)`} />
        ))}
      </g>
      <circle cx='60' cy='44' r='27' fill={C.coral} />
      <path d='M48 45L57 54L73 36' fill='none' stroke='#fff' strokeWidth='7' strokeLinecap='round' strokeLinejoin='round' pathLength='1' className='ha-draw' />
    </Art>
  )
}

/** Paper plane leaving a trail. */
export function PlaneArt(p: Props) {
  return (
    <Art {...p}>
      <path d='M6 112C18 84 40 104 36 84S34 70 46 74' fill='none' stroke={C.gold} strokeWidth='7' strokeLinecap='round' pathLength='1' className='ha-draw' />
      <g className='ha-face' style={from(-34, 34)}>
        <path d='M114 8L8 50L44 66Z' fill={C.blue} />
        <path d='M114 8L44 66L50 100L66 76Z' fill={C.blueDark} />
        <path d='M114 8L62 74L92 90Z' fill={C.coral} />
      </g>
    </Art>
  )
}

/** Intern pass on a lanyard. */
export function BadgeArt(p: Props) {
  return (
    <Art {...p}>
      <g className='ha-swing' style={{ transformOrigin: '60px -10px' }}>
        <path d='M38 -4L60 34L82 -4' fill='none' stroke={C.coral} strokeWidth='9' strokeLinejoin='round' />
        <rect x='26' y='34' width='68' height='80' rx='10' fill={C.blue} />
        <path d='M26 88H94V104A10 10 0 0 1 84 114H36A10 10 0 0 1 26 104Z' fill={C.blueDark} />
        <rect x='50' y='29' width='20' height='11' rx='4' fill={C.ink} />
        <circle cx='60' cy='58' r='9' fill={C.gold} />
        <path d='M43 84A17 15 0 0 1 77 84Z' fill={C.gold} />
        <path d='M42 101H78' stroke='#fff' strokeWidth='5' strokeLinecap='round' pathLength='1' className='ha-draw' />
      </g>
    </Art>
  )
}

/** Workshop screen: a lesson being drawn on the board. */
export function BoardArt(p: Props) {
  return (
    <Art {...p}>
      <path d='M44 84L32 114M76 84L88 114' stroke={C.ink} strokeWidth='7' strokeLinecap='round' />
      <rect x='8' y='14' width='104' height='72' rx='9' fill={C.gold} />
      <rect x='17' y='23' width='86' height='54' rx='4' fill='#fff' />
      <path d='M28 64C38 34 48 34 54 50S72 66 92 34' fill='none' stroke={C.coral} strokeWidth='7' strokeLinecap='round' pathLength='1' className='ha-draw' />
      <circle cx='92' cy='34' r='7' fill={C.blue} className='ha-pop-in' style={{ transformOrigin: '92px 34px' }} />
      <rect x='4' y='8' width='112' height='11' rx='5.5' fill={C.ink} />
    </Art>
  )
}

/** Project on a stand, under a light. */
export function StageArt(p: Props) {
  return (
    <Art {...p}>
      <path d='M60 6L102 100H18Z' fill={C.gold} opacity='.35' style={{ opacity: 'calc(var(--go) * 0.4)' }} />
      <path d='M46 2H74L70 16H50Z' fill={C.ink} />
      <rect x='16' y='96' width='88' height='18' rx='6' fill={C.blueDark} />
      <rect x='26' y='82' width='68' height='16' rx='5' fill={C.blue} />
      <g className='ha-face' style={from(0, 24)}>
        <path d='M60 32L69 50L89 53L74 67L78 82H42L46 67L31 53L51 50Z' fill={C.coral} stroke={C.coral} strokeWidth='4' strokeLinejoin='round' />
        <path d='M60 32L69 50L89 53L74 67L78 82H60Z' fill={C.coralDark} />
      </g>
    </Art>
  )
}
