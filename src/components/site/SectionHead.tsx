import type { ReactNode } from 'react'

type Props = {
  title: ReactNode
  lead?: ReactNode
  as?: 'h1' | 'h2'
}

/** Heading with an optional one-paragraph introduction. */
export default function SectionHead({ title, lead, as: Tag = 'h2' }: Props) {
  return (
    <div className='max-w-3xl'>
      <Tag className={Tag === 'h1' ? 'text-[clamp(2.2rem,5vw,3.75rem)]' : 'text-[clamp(1.6rem,3vw,2.25rem)]'}>{title}</Tag>
      {lead && <p className='text-ink-soft mt-4 max-w-2xl text-base leading-relaxed sm:text-[1.05rem]'>{lead}</p>}
    </div>
  )
}
