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

/** One continuous strip of portraits: a row on desktop, a swipe row on smaller screens. */
export default function TeamRow() {
  return (
    <ul className='no-scrollbar bleed flex snap-x gap-3 overflow-x-auto [scroll-padding-inline:var(--gutter)] xl:mx-0 xl:grid xl:grid-cols-7 xl:px-0' tabIndex={0} aria-label='Studio team'>
      {TEAM.map(([file, name, role]) => (
        <li key={file} className='w-44 shrink-0 snap-start sm:w-56 xl:w-auto'>
          <Image src={`/img/team/${file}.webp`} alt='' width={560} height={700} sizes='(min-width: 1280px) 13vw, 224px' className='aspect-[4/5] w-full rounded-2xl object-cover' />
          <p className='mt-3 font-semibold tracking-[-0.02em]'>{name}</p>
          <p className='text-ink-soft text-sm'>{role}</p>
        </li>
      ))}
    </ul>
  )
}
