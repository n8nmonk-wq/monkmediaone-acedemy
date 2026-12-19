import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  center?: boolean
  className?: string
  as?: 'h1' | 'h2'
}

/** Section heading: Kanit label, large medium-weight title, quiet lead. Reveals on scroll. */
export default function SectionHead({ eyebrow, title, lead, center, className = '', as: Tag = 'h2' }: Props) {
  return (
    <div data-reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <span className={`label text-ink-soft inline-flex items-center gap-2 ${center ? 'justify-center' : ''}`}>
        <span className='bg-brand size-1.5 rounded-full' />
        {eyebrow}
      </span>
      <Tag className={`mt-5 ${Tag === 'h1' ? 'text-[clamp(2.4rem,6vw,4.25rem)]' : 'text-[clamp(2rem,4.4vw,3.25rem)]'}`}>{title}</Tag>
      {lead && <p className={`text-ink-soft mt-5 max-w-xl text-base leading-relaxed sm:text-[1.05rem] ${center ? 'mx-auto' : ''}`}>{lead}</p>}
    </div>
  )
}
