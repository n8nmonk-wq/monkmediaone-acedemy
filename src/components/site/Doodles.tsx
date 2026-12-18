// Hand-drawn accents in the style of the Monk Media One social posts.
type P = { className?: string }

export const Sparkle = ({ className }: P) => (
  <svg viewBox='0 0 40 40' className={className} aria-hidden='true'>
    <path d='M20 2c1.6 10 8 16.4 18 18-10 1.6-16.4 8-18 18-1.6-10-8-16.4-18-18 10-1.6 16.4-8 18-18Z' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinejoin='round' />
  </svg>
)

export const CurvyArrow = ({ className }: P) => (
  <svg viewBox='0 0 120 80' className={className} aria-hidden='true' fill='none' stroke='currentColor' strokeWidth='3' strokeLinecap='round'>
    <path d='M6 14c30-14 78-6 88 26 4 14-2 24-8 30' />
    <path d='M74 62l12 9 6-14' strokeLinejoin='round' />
  </svg>
)

export const Burst = ({ className }: P) => (
  <svg viewBox='0 0 40 40' className={className} aria-hidden='true' fill='none' stroke='currentColor' strokeWidth='3' strokeLinecap='round'>
    <path d='M6 30 14 22M10 38l6-12M2 20l10 2' />
  </svg>
)

export const Squiggle = ({ className }: P) => (
  <svg viewBox='0 0 120 40' className={className} aria-hidden='true' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round'>
    <path d='M2 30c10-24 20-24 24 0s16 22 24-2 18-22 24 0 16 20 24-4 14-18 20-6' />
  </svg>
)

export const Stripes = ({ className }: P) => (
  <svg viewBox='0 0 200 120' className={className} aria-hidden='true' strokeLinecap='round' strokeWidth='26'>
    <line x1='20' y1='110' x2='80' y2='10' stroke='#fdbd4b' />
    <line x1='80' y1='110' x2='140' y2='10' stroke='#5170fd' />
    <line x1='140' y1='110' x2='200' y2='10' stroke='#ff5c5c' />
  </svg>
)
