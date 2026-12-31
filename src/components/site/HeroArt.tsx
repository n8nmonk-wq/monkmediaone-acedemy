import type { CSSProperties } from 'react'

// Four flat vectors in the logo's colours, one per skill in the headline.
// Each arrives at --at and moves once with --go (0 to 1). Sized in em, so they scale with the words.
const C = { gold: '#fdbd4b', goldDark: '#eca52b', blue: '#526fff', blueDark: '#3a55dd', coral: '#ff6b64', coralDark: '#e84f49', ink: '#1b1a18' }

type Props = { at: number }

function Art({ at, children }: Props & { children: React.ReactNode }) {
  return (
    <svg viewBox='0 0 120 120' className='ha' style={{ '--at': `${at}s` } as CSSProperties}>
      {children}
    </svg>
  )
}

/** Clapperboard: the arm snaps open. */
export function VideoArt({ at }: Props) {
  return (
    <Art at={at}>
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
export function DesignArt({ at }: Props) {
  return (
    <Art at={at}>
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
export function CubeArt({ at }: Props) {
  return (
    <Art at={at}>
      <g strokeWidth='5' strokeLinejoin='round'>
        <path className='ha-face' style={{ '--x': 0, '--y': -18 } as CSSProperties} d='M60 9L103 33L60 57L17 33Z' fill={C.gold} stroke={C.gold} />
        <path className='ha-face' style={{ '--x': -16, '--y': 10 } as CSSProperties} d='M14 41L56 64.500V112L14 88Z' fill={C.blue} stroke={C.blue} />
        <path className='ha-face' style={{ '--x': 16, '--y': 10 } as CSSProperties} d='M106 41L64 64.500V112L106 88Z' fill={C.coral} stroke={C.coral} />
      </g>
      <path className='ha-face' style={{ '--x': 0, '--y': -18 } as CSSProperties} d='M60 22L80 33L60 44L40 33Z' fill='#fff' opacity='.55' />
    </Art>
  )
}

/** Megaphone: the message goes out. */
export function MarketingArt({ at }: Props) {
  return (
    <Art at={at}>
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
