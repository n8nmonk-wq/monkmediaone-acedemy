import type { CSSProperties } from 'react'

import Link from 'next/link'

import { CubeArt, DesignArt, MarketingArt, VideoArt } from '@/components/site/HeroArt'

/*
 * First screen. A cut opens the page, then each word of the headline acts out its own skill and stays that way.
 * All of it is CSS (see "Hero reveal" in globals.css), so it needs no script and is skipped for reduced motion.
 */
const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties

const HANDLES = [0, 50, 100].flatMap(x => [0, 50, 100].map(y => [x, y])).filter(([x, y]) => x !== 50 || y !== 50)

function Video() {
  return (
    <span className='hw hw-cut' style={at(2.1)}>
      <span>video,</span>
      <span>video,</span>
      <i />
    </span>
  )
}

function Design() {
  return (
    <span className='hw hw-box' style={at(2.4)}>
      design,
      <i>
        {HANDLES.map(([x, y]) => (
          <b key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
      </i>
    </span>
  )
}

function ThreeD() {
  return (
    <span className='hw hw-depth' style={at(2.7)}>
      {[5, 4, 3, 2, 1].map(i => (
        <span key={i} style={{ '--i': i } as CSSProperties}>
          3D
        </span>
      ))}
      <em>3D</em>
    </span>
  )
}

function Marketing() {
  return (
    <span className='hw hw-grow' style={at(3)}>
      {[...'marketing.'].map((l, i) => (
        <span key={i} style={{ '--i': i, fontSize: `${0.62 + i * 0.05}em` } as CSSProperties}>
          {l}
        </span>
      ))}
    </span>
  )
}

export default function HeroReveal() {
  return (
    <section className='hero relative overflow-hidden'>
      <div className='wrap flex min-h-[calc(100svh-4.5rem)] flex-col justify-between gap-8 pt-8 pb-10 lg:gap-6 lg:pt-6 lg:pb-12'>
        <h1 className='hero-line my-auto'>
          <span className='sr-only'>Learn video, design, 3D and marketing.</span>
          <span aria-hidden='true'>
            <span className='hl' style={at(1.25)}>
              Learn <br className='sm:hidden' />
              <Video />
              <VideoArt at={2.2} />
            </span>
            <span className='hl' style={at(1.37)}>
              <Design />
              <DesignArt at={2.5} /> <br className='sm:hidden' />
              <ThreeD />
              <CubeArt at={2.8} /> <span className='sm:hidden'>and</span>
            </span>
            <span className='hl' style={at(1.49)}>
              <span className='max-sm:hidden'>and </span>
              <Marketing />
              <MarketingArt at={3.1} />
            </span>
          </span>
        </h1>
        <div className='hero-foot flex flex-col gap-6 sm:flex-row-reverse sm:items-center sm:justify-end sm:gap-8'>
          <p className='max-w-sm text-lg leading-relaxed sm:text-xl'>In person, inside a working studio in Ahmedabad.</p>
          <div className='flex flex-wrap gap-3'>
            <Link href='#courses' className='btn btn-ink btn-lg'>
              Choose a course
            </Link>
            <Link href='/enquire' className='btn btn-ghost btn-lg'>
              Request details
            </Link>
          </div>
        </div>
      </div>

      <div className='curtain' aria-hidden='true'>
        <span>
          <b>Learn</b>
        </span>
        <span>
          <b>Learn</b>
        </span>
        <i />
      </div>
    </section>
  )
}
