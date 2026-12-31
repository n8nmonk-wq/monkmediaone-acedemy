import type { CSSProperties, ReactNode } from 'react'

// Headline words that act once and stay that way. Movement is CSS (see "Hero reveal" and "Page titles" in globals.css).
export const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties

type Word = { at: number; children: string }

const HANDLES = [0, 50, 100].flatMap(x => [0, 50, 100].map(y => [x, y])).filter(([x, y]) => x !== 50 || y !== 50)

/** Sliced by a playhead. */
export const Cut = ({ at: t, children }: Word) => (
  <span className='hw hw-cut' style={at(t)}>
    <span>{children}</span>
    <span>{children}</span>
    <i />
  </span>
)

/** Selected, with stretch handles. */
export const Box = ({ at: t, children }: Word) => (
  <span className='hw hw-box' style={at(t)}>
    {children}
    <i>
      {HANDLES.map(([x, y]) => (
        <b key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
    </i>
  </span>
)

/** Stacked into depth. */
export const Depth = ({ at: t, children }: Word) => (
  <span className='hw hw-depth' style={at(t)}>
    {[5, 4, 3, 2, 1].map(i => (
      <span key={i} style={{ '--i': i } as CSSProperties}>
        {children}
      </span>
    ))}
    <em>{children}</em>
  </span>
)

/** Letters grow from small to large. */
export const Grow = ({ at: t, children }: Word) => (
  <span className='hw hw-grow' style={at(t)}>
    {[...children].map((l, i) => (
      <span key={i} style={{ '--i': i, fontSize: `${0.62 + (i * 0.45) / Math.max(children.length - 1, 1)}em` } as CSSProperties}>
        {l}
      </span>
    ))}
  </span>
)

/** Underlined by a drawn stroke. */
export const Line = ({ at: t, children }: Word) => (
  <span className='hw hw-line' style={at(t)}>
    {children}
    <svg viewBox='0 0 200 20' preserveAspectRatio='none'>
      <path d='M4 13C50 3 120 3 196 10' pathLength='1' className='ha-draw' />
    </svg>
  </span>
)

/** Typed letter by letter, with the cursor left blinking. */
export const Typed = ({ at: t, children }: Word) => (
  <span className='hw-typed'>
    {children.split(' ').map((word, w, all) => {
      const before = all.slice(0, w).join(' ').length

      return (
        <span key={w}>
          <span className='whitespace-nowrap'>
            {[...word].map((l, i) => (
              <span key={i} className='hw-key' style={at(t + (before + i) * 0.045)}>
                {l}
              </span>
            ))}
            {w === all.length - 1 && <i className='tile-blink' />}
          </span>{' '}
        </span>
      )
    })}
  </span>
)

/** Page heading: `text` is what screen readers and search engines get, children are the moving version. */
export function PageTitle({ text, children, className = '' }: { text: string; children: ReactNode; className?: string }) {
  return (
    <h1 className={`t-page ${className}`}>
      <span className='sr-only'>{text}</span>
      <span aria-hidden='true' className='hl hl-wrap' style={at(0.05)}>
        {children}
      </span>
    </h1>
  )
}
