import type { CSSProperties } from 'react'

import { MAKES } from '@/components/site/makes'

/** One learner, one mentor, one screen. The learner's red piece lands on the screen and the course's work is made from it. */
export default function Studio({ slug }: { slug: string }) {
  const m = MAKES[slug]
  const { x, y, w, h, turn = 0 } = m.piece

  return (
    <svg viewBox='0 0 1200 530' role='img' aria-label={`A learner places a piece on a large screen beside a mentor, and it becomes part of the finished work: ${m.word}.`}>
      <path d='M60 0H1140V420H60Z' fill='#f3f4f8' />
      <path d='M60 0L130 24V420L60 520ZM1140 0L1070 24V420L1140 520Z' fill='#e2e5ed' />
      <path d='M130 420H1070L1140 520H60Z' fill='#e8eaf1' />
      <g fill='#d3d7e2'>
        <path d='M158 112H292V120H158Z' />
        <path d='M170 66H184V112H170ZM188 58H200V112H188ZM204 72H222V112H204ZM240 84H282V112H240Z' />
        <circle cx='261' cy='74' r='10' />
        <path d='M930 44H1040V136H930Z' />
      </g>
      <path d='M938 52H1032V128H938Z' fill='#f3f4f8' />
      <path d='M963 72L971 84L960 112L946 119ZM985 72L998 109L989 105L985 119L981 105L972 109ZM1007 72L999 84L1010 112L1024 119Z' fill='#d3d7e2' />

      <rect x='350' y='34' width='500' height='330' rx='20' fill='#1b1a18' />
      <rect x='360' y='44' width='480' height='310' rx='12' fill='#fbfbfe' />
      <ellipse cx='225' cy='512' rx='105' ry='7' fill='#d9dce6' />
      <ellipse cx='985' cy='512' rx='85' ry='7' fill='#d9dce6' />

      <g transform='translate(360 44)' key={slug} className='mk'>
        {m.under}
        <g
          className='mk-piece'
          style={{ '--x': `${x + w / 2}px`, '--y': `${y + h / 2}px`, '--sx': w / 54, '--sy': h / 54, '--turn': `${turn}deg` } as CSSProperties}
        >
          <rect x='-27' y='-27' width='54' height='54' rx='4' fill='#ff5c5c' />
        </g>
        {m.over}
      </g>

      <image key={`p${slug}`} className='mk-push' href='/art/learner.webp' x='130' y='114' width='248' height='400' />
      <image href='/art/mentor.webp' x='872' y='170' width='220' height='343' />
    </svg>
  )
}
