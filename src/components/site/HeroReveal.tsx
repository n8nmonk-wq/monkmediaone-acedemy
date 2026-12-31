import Link from 'next/link'

import { CubeArt, DesignArt, MarketingArt, VideoArt } from '@/components/site/HeroArt'
import { at, Box, Cut, Depth, Grow } from '@/components/site/Words'

/*
 * First screen. A cut opens the page, then each word of the headline acts out its own skill and stays that way.
 * All of it is CSS (see "Hero reveal" in globals.css), so it needs no script and is skipped for reduced motion.
 */
export default function HeroReveal() {
  return (
    <section className='hero relative z-10 overflow-x-clip'>
      <div className='wrap @container grid gap-[clamp(2.25rem,4vw,4.5rem)] pt-[clamp(2rem,4vw,4.5rem)] pb-[clamp(0.5rem,1.2vw,1.5rem)]'>
        <h1 className='hero-line'>
          <span className='sr-only'>Learn video, design, 3D and marketing.</span>
          {/* Five lines on phones, three on tablets, two on desktop. Each word travels with its vector. */}
          <span aria-hidden='true'>
            <span className='hl' style={at(1.15)}>
              Learn
            </span>{' '}
            <br className='sm:hidden' />
            <span className='hl' style={at(1.2)}>
              <Cut at={1.55}>video,</Cut>
              <VideoArt at={1.55} />
            </span>{' '}
            <br className='lg:hidden' />
            <span className='hl' style={at(1.25)}>
              <Box at={1.75}>design,</Box>
              <DesignArt at={1.75} />
            </span>{' '}
            <br className='sm:max-lg:hidden' />
            <span className='hl' style={at(1.3)}>
              <Depth at={1.95}>3D</Depth>
              <CubeArt at={1.95} />
            </span>{' '}
            <br className='max-sm:hidden lg:hidden' />
            <span className='hl' style={at(1.35)}>
              and
            </span>{' '}
            <br className='sm:hidden' />
            <span className='hl' style={at(1.4)}>
              <Grow at={2.1}>marketing.</Grow>
              <MarketingArt at={2.1} />
            </span>
          </span>
        </h1>
        <div className='hero-foot flex flex-col gap-6 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-8'>
          <p className='text-lg leading-relaxed sm:max-lg:max-w-64 sm:text-xl lg:text-2xl'>In person, inside a working studio in Ahmedabad.</p>
          <div className='flex shrink-0 flex-wrap gap-3'>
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
