import type { CSSProperties } from 'react'

import Link from 'next/link'

import { ArrowRightIcon } from 'lucide-react'

import CourseWord from '@/components/site/CourseWord'
import { GOALS } from '@/components/site/goals'
import { CubeArt, DesignArt, MarketingArt, VideoArt } from '@/components/site/HeroArt'
import { courseLength, courseWord, type Course } from '@/lib/types'

const ART = { editor: VideoArt, marketer: MarketingArt, '3d': CubeArt, designer: DesignArt }

/** Every career as a run of courses that act one after another. All rows share one scale, so a longer course is a wider tile. */
export default function PathList({ courses }: { courses: Course[] }) {
  const paths = GOALS.map(g => {
    const steps = g.slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

    return { ...g, steps, total: steps.reduce((n, c) => n + c.weeks, 0) }
  })

  // Three spare weeks leave room for the closing tile on the longest path.
  const scale = Math.max(...paths.map(p => p.total), 1) + 3

  return (
    <div className='flex flex-col gap-20 lg:gap-28'>
      {paths.map(p => {
        const Art = ART[p.id]

        return (
          <section key={p.id} id={p.id} className='scroll-mt-24'>
            <div className='flex items-end gap-4 sm:gap-7'>
              <div className='see shrink-0'>
                <Art className='w-20 sm:w-28 lg:w-[8.5vw] lg:max-w-40' />
              </div>
              <h2 className='rise text-[clamp(1.75rem,4vw,4rem)] !leading-[1.05] !tracking-[-0.045em]'>{p.label}</h2>
            </div>
            <ol className='mt-6 grid grid-cols-2 gap-3 lg:mt-8 lg:flex lg:gap-4'>
              {p.steps.map((c, i) => (
                <li key={c.slug} className='rise min-w-0 lg:w-[var(--w)]' style={{ '--w': `${(c.weeks / scale) * 100}%` } as CSSProperties}>
                  <Link href={`/courses/${c.slug}`} className='tile tile-loop flex h-full flex-col rounded-2xl p-4 lg:h-[clamp(17rem,21vw,24rem)] lg:p-5' style={{ animationDelay: `${i * 0.7}s` }}>
                    <span className='num text-lg font-semibold'>{i + 1}</span>
                    <CourseWord {...courseWord(c)} className='min-h-0 w-full flex-1' />
                    <h3 className='mt-2 text-[1.0625rem] !leading-tight xl:text-xl'>{c.title}</h3>
                    <p className='mt-1.5 opacity-70'>{courseLength(c)}</p>
                  </Link>
                </li>
              ))}
              <li className='rise min-w-0 max-lg:last:odd:col-span-2 lg:flex-1'>
                <Link href={`/enquire?path=${p.id}`} className='tile group flex h-full min-h-40 flex-col justify-between rounded-2xl p-4 lg:p-5' data-tone='gold'>
                  <span className='font-semibold'>
                    <span className='block text-[clamp(3rem,5vw,5.5rem)] leading-none font-bold tracking-[-0.06em]'>{p.total}</span>
                    <span className='text-[1.0625rem] xl:text-xl'>weeks</span>
                  </span>
                  <span className='mt-auto flex items-center justify-between gap-2 text-[1.0625rem] leading-tight font-semibold xl:text-xl'>
                    Request details
                    <ArrowRightIcon className='size-5 shrink-0 transition-transform duration-500 ease-(--spring) group-hover:translate-x-1' aria-hidden='true' />
                  </span>
                </Link>
              </li>
            </ol>
          </section>
        )
      })}
    </div>
  )
}
