import type { CSSProperties } from 'react'

import Image from 'next/image'

// The studio team as published on monkmediaone.com/about-us.
const TEAM = [
  ['dhruv', 'Dhruv Desai', 'Founder & CEO'],
  ['shailvee', 'Shailvee', 'Creative Director'],
  ['aayush', 'Aayush', 'Graphic Designer'],
  ['ayush', 'Ayush', 'Graphic Designer'],
  ['bhavik', 'Bhavik', 'Project Manager'],
  ['pranjal', 'Pranjal', 'AI Automation Engineer'],
  ['jaimin', 'Jaimin', 'AI Automation Engineer']
]

/** One strip of portraits that opens on arrival. Pointing at someone gives them more of the row; smaller screens swipe. */
export default function TeamRow() {
  return (
    <ul className='no-scrollbar bleed flex snap-x gap-3 overflow-x-auto [scroll-padding-inline:var(--gutter)] xl:mx-0 xl:px-0' tabIndex={0} aria-label='Studio team'>
      {TEAM.map(([file, name, role], i) => (
        <li key={file} className='person w-44 shrink-0 snap-start sm:w-56 xl:w-0 xl:shrink' style={{ '--i': i } as CSSProperties}>
          <Image src={`/img/team/${file}.webp`} alt='' width={560} height={700} sizes='(min-width: 1280px) 22vw, 224px' className='aspect-[4/5] w-full rounded-2xl object-cover xl:aspect-auto xl:h-[21vw]' />
          <p className='mt-3 text-lg font-semibold tracking-[-0.02em]'>{name}</p>
          <p className='text-ink-soft text-sm'>{role}</p>
        </li>
      ))}
    </ul>
  )
}
