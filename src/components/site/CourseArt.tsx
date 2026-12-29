import type { ReactNode } from 'react'

import type { Category, Course } from '@/lib/types'

const INK = '#1b1a18'
const GOLD = '#fdbd4b'
const CORAL = '#ff7a70'
const BLUE = '#4059ee'
const SKY = '#aab8ff'
const PAPER = '#ffffff'

const wave = [8, 14, 22, 12, 26, 18, 9, 16, 24, 28, 14, 10, 20, 25, 13, 7, 17, 23, 11, 19, 27, 15, 9, 21, 12, 18, 24, 10]

/** A video timeline: clips, captions, sound and the playhead. */
const Timeline = () => (
  <>
    <rect x='20' y='14' width='400' height='190' rx='12' fill={INK} />
    {[60, 100, 140, 180, 220, 260, 300, 340, 380].map(x => (
      <rect key={x} x={x} y='26' width='2' height='7' fill={PAPER} opacity='.35' />
    ))}
    {[
      [36, 62, GOLD],
      [101, 104, PAPER],
      [208, 46, GOLD],
      [257, 143, PAPER]
    ].map(([x, w, f]) => (
      <rect key={x} x={x} y='44' width={w} height='46' rx='5' fill={f as string} />
    ))}
    {[
      [58, 74],
      [150, 58],
      [226, 92]
    ].map(([x, w]) => (
      <rect key={x} x={x} y='97' width={w} height='16' rx='4' fill={CORAL} />
    ))}
    <rect x='36' y='121' width='364' height='42' rx='5' fill={BLUE} />
    {wave.map((h, i) => (
      <rect key={i} x={46 + i * 12.4} y={142 - h / 2} width='5' height={h} rx='2.5' fill={PAPER} opacity='.9' />
    ))}
    <path d='M190 24h16v9l-8 8-8-8z' fill={CORAL} />
    <rect x='196.5' y='34' width='3' height='150' fill={CORAL} />
  </>
)

/** Three vertical ad frames: hook, product, offer. */
const Reels = () => (
  <>
    <rect x='62' y='40' width='92' height='164' rx='10' fill={INK} />
    <rect x='74' y='62' width='68' height='13' rx='3' fill={GOLD} />
    <rect x='74' y='81' width='50' height='13' rx='3' fill={PAPER} />
    <circle cx='108' cy='136' r='17' fill={PAPER} />
    <path d='m103 127 14 9-14 9z' fill={INK} />
    <rect x='166' y='14' width='108' height='190' rx='11' fill={PAPER} />
    <circle cx='220' cy='96' r='42' fill={GOLD} />
    <rect x='211' y='50' width='18' height='17' rx='3' fill={INK} />
    <path d='M204 74q0-9 8-9h16q8 0 8 9v64q0 8-8 8h-16q-8 0-8-8z' fill={BLUE} />
    <rect x='204' y='92' width='32' height='26' fill={PAPER} />
    <rect x='180' y='162' width='80' height='11' rx='3' fill={INK} />
    <rect x='286' y='40' width='92' height='164' rx='10' fill={INK} />
    <circle cx='332' cy='94' r='27' fill={CORAL} />
    <path d='m320 94 9 9 16-18' stroke={PAPER} strokeWidth='6' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    <rect x='300' y='140' width='64' height='22' rx='6' fill={GOLD} />
  </>
)

/** A lit 3D model on a viewport floor. */
const Viewport = () => (
  <>
    <g stroke={PAPER} strokeWidth='1.5' opacity='.32'>
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => (
        <path key={`a${i}`} d={`M${220 + i * 36 - 144} ${128 + i * 18 + 72}l288 -144`} />
      ))}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => (
        <path key={`b${i}`} d={`M${220 + i * 36 - 144} ${128 - i * 18 - 72}l288 144`} />
      ))}
    </g>
    <path d='m220 152 96 -48 60 30 -96 48z' fill={INK} opacity='.3' />
    <path d='m148 70 72 36v82l-72 -36z' fill={GOLD} />
    <path d='m292 70 -72 36v82l72 -36z' fill={CORAL} />
    <path d='m220 34 72 36 -72 36 -72 -36z' fill={PAPER} />
    <ellipse cx='220' cy='70' rx='36' ry='18' fill={SKY} />
    <path d='M184 34v36a36 18 0 0 0 72 0V34z' fill='#e4e9ff' />
    <path d='M220 88a36 18 0 0 0 36 -18V34h-36z' fill={SKY} />
    <ellipse cx='220' cy='34' rx='36' ry='18' fill={PAPER} />
    <g strokeWidth='4' strokeLinecap='round'>
      <path d='M392 50V20' stroke={GOLD} />
      <path d='m392 50 24 12' stroke={CORAL} />
      <path d='m392 50 -24 12' stroke={PAPER} />
    </g>
  </>
)

/** A storyboard: wide, middle and close shots of one scene. */
const Storyboard = () => (
  <>
    {[24, 158, 292].map((x, i) => (
      <g key={x} transform={`translate(${x} ${[34, 18, 34][i]})`}>
        <rect width='124' height='170' rx='8' fill={PAPER} />
        <svg x='9' y='9' width='106' height='88' viewBox='0 0 106 88'>
          <rect width='106' height='88' fill={[SKY, GOLD, CORAL][i]} />
          {i === 0 && (
            <>
              <circle cx='78' cy='26' r='12' fill={PAPER} />
              <path d='m0 70 34 -34 26 24 16 -14 30 28v14H0z' fill='#246b41' />
              <path d='M44 88 56 62h6l14 26z' fill={PAPER} />
            </>
          )}
          {i === 1 && (
            <>
              <circle cx='53' cy='56' r='26' fill={CORAL} />
              <path d='M0 58h106v30H0z' fill='#246b41' />
              <path d='M38 88 50 58h6l12 30z' fill={PAPER} />
            </>
          )}
          {i === 2 && (
            <>
              <circle cx='53' cy='44' r='32' fill={GOLD} />
              <circle cx='53' cy='44' r='20' fill={PAPER} />
              <circle cx='53' cy='44' r='9' fill={INK} />
            </>
          )}
        </svg>
        <rect x='9' y='107' width='88' height='6' rx='3' fill={INK} opacity='.75' />
        <rect x='9' y='120' width='62' height='6' rx='3' fill={INK} opacity='.3' />
        <rect x='9' y='133' width='74' height='6' rx='3' fill={INK} opacity='.3' />
      </g>
    ))}
  </>
)

/** A small brand kit: type, colour and a mark on its grid. */
const BrandKit = () => (
  <>
    <rect x='26' y='18' width='170' height='186' rx='12' fill={INK} />
    <text x='111' y='136' textAnchor='middle' fontSize='104' fontWeight='700' letterSpacing='-6' fill={PAPER} style={{ fontFamily: 'var(--font-sans)' }}>
      Aa
    </text>
    {[CORAL, GOLD, BLUE, INK].map((f, i) => (
      <rect key={f} x={208 + i * 51} y='18' width='46' height='70' rx='8' fill={f} />
    ))}
    <rect x='208' y='100' width='199' height='104' rx='12' fill={PAPER} />
    <g fill='none' stroke={CORAL} strokeWidth='1.2' opacity='.7'>
      <path d='M208 152h199M307 100v104M262 100v104M352 100v104' />
      <circle cx='307' cy='152' r='45' />
    </g>
    <path d='M307 107a45 45 0 0 1 0 90z' fill={BLUE} />
    <path d='M307 107a45 45 0 0 0 0 90z' fill={CORAL} />
    <circle cx='307' cy='152' r='17' fill={PAPER} />
  </>
)

const posts: Record<number, string> = { 1: GOLD, 3: CORAL, 6: PAPER, 8: GOLD, 11: SKY, 13: CORAL, 15: GOLD, 18: PAPER, 20: SKY, 22: CORAL, 24: GOLD, 27: SKY }

/** A 30-day content calendar with posts, ads and emails placed on it. */
const Calendar = () => (
  <>
    {Array.from({ length: 30 }, (_, i) => (
      <rect key={i} x={24 + (i % 7) * 57} y={12 + Math.floor(i / 7) * 37} width='50' height='30' rx='6' fill={posts[i] ?? PAPER} opacity={posts[i] ? 1 : 0.14} />
    ))}
    {[1, 8, 15, 24].map(i => (
      <path key={i} d={`m${44 + (i % 7) * 57} ${19 + Math.floor(i / 7) * 37} 13 8 -13 8z`} fill={INK} />
    ))}
    {[3, 13, 22].map(i => (
      <circle key={i} cx={49 + (i % 7) * 57} cy={27 + Math.floor(i / 7) * 37} r='8' fill={PAPER} />
    ))}
  </>
)

/** An automation: one prompt feeding image, voice and video. */
const Workflow = () => (
  <>
    <g fill='none' stroke={INK} strokeWidth='3'>
      <path d='M136 106C172 106 158 46 194 46' />
      <path d='M136 106C172 106 158 166 194 166' />
      <path d='M290 46C326 46 306 106 334 106' />
      <path d='M290 166C326 166 306 106 334 106' />
    </g>
    {(
      [
        [22, 76, 116, 'Prompt', GOLD, INK],
        [192, 18, 100, 'Image', CORAL, INK],
        [192, 138, 100, 'Voice', PAPER, INK],
        [330, 76, 92, 'Video', BLUE, PAPER]
      ] as const
    ).map(([x, y, w, t, f, c]) => (
      <g key={t}>
        <rect x={x} y={y} width={w} height='58' rx='12' fill={f} />
        <text x={x + w / 2} y={y + 36} textAnchor='middle' fontSize='20' fontWeight='600' fill={c} style={{ fontFamily: 'var(--font-sans)' }}>
          {t}
        </text>
      </g>
    ))}
  </>
)

/** The internship: a brief, its steps ticked off, and the signed hours record. */
const Brief = () => (
  <>
    <rect x='28' y='16' width='216' height='190' rx='10' fill={PAPER} />
    <rect x='46' y='34' width='96' height='13' rx='3' fill={INK} />
    {[0, 1, 2, 3].map(i => (
      <g key={i} transform={`translate(46 ${64 + i * 33})`}>
        <rect width='20' height='20' rx='5' fill={i < 3 ? BLUE : '#e6e3df'} />
        {i < 3 && <path d='m5 10 4 4 7 -8' stroke={PAPER} strokeWidth='3' fill='none' strokeLinecap='round' strokeLinejoin='round' />}
        <rect x='32' y='6' width={[120, 92, 134, 104][i]} height='8' rx='4' fill={INK} opacity={i < 3 ? 0.75 : 0.25} />
      </g>
    ))}
    <rect x='258' y='46' width='154' height='160' rx='10' fill={GOLD} />
    {[52, 74, 38, 88, 66].map((h, i) => (
      <rect key={i} x={276 + i * 25} y={150 - h} width='17' height={h} rx='3' fill={INK} />
    ))}
    <path d='M276 184c14 -26 20 -14 16 -2 12 -18 18 -12 18 -2 10 -10 14 -8 20 0 12 -8 20 -6 44 -4' fill='none' stroke={CORAL} strokeWidth='4' strokeLinecap='round' />
  </>
)

const BY_SLUG: Record<string, () => ReactNode> = {
  'studio-internship': Brief,
  'ai-video-editing': Timeline,
  'product-ad-reels': Reels,
  'blender-ai': Viewport,
  'mobile-storytelling': Storyboard,
  'design-brand-basics': BrandKit,
  'digital-marketing': Calendar,
  'ai-tools-for-creators': Workflow
}

const BY_CATEGORY: Record<Category, () => ReactNode> = { Video: Timeline, '3D': Viewport, Design: BrandKit, Marketing: Calendar, AI: Workflow }

/** Shows the thing a course teaches you to make. Decorative: the title beside it carries the meaning. */
export default function CourseArt({ course, className }: { course: Pick<Course, 'slug' | 'category'>; className?: string }) {
  const Art = BY_SLUG[course.slug] ?? BY_CATEGORY[course.category]

  return (
    <svg viewBox='0 0 440 204' className={className} aria-hidden='true'>
      {Art()}
    </svg>
  )
}
