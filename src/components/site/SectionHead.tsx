import type { ReactNode } from 'react'

type Props = { eyebrow: string; title: ReactNode; lead?: ReactNode; center?: boolean; className?: string }

export default function SectionHead({ eyebrow, title, lead, center, className = '' }: Props) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <span className='bg-gold-soft text-ink inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase'>
        <span className='bg-gold size-1.5 rounded-full' />
        {eyebrow}
      </span>
      <h2 className='mt-4 text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.1] font-bold'>{title}</h2>
      {lead && <p className='text-ink-soft mt-4 text-lg leading-relaxed'>{lead}</p>}
    </div>
  )
}
