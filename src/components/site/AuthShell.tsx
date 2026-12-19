import type { ReactNode } from 'react'

import { CheckIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

const PERKS = ['Apply to any course in one click', 'Track your applications and batches', 'Your projects and certificates in one place']

export default function AuthShell({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead: string; children: ReactNode }) {
  return (
    <section className='mx-auto grid w-full max-w-7xl items-start gap-12 px-5 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'>
      <div>
        <SectionHead as='h1' eyebrow={eyebrow} title={title} lead={lead} />
        <ul className='border-line mt-10 border-t max-lg:hidden'>
          {PERKS.map((p, i) => (
            <li key={p} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties} className='border-line flex items-center gap-3 border-b py-4 text-sm'>
              <span className='bg-brand-tint text-brand-ink grid size-6 place-items-center rounded-full'>
                <CheckIcon className='size-3.5' />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className='fade-up shadow-soft-lg w-full rounded-[1.75rem] bg-white p-6 sm:p-10' style={{ '--d': '120ms' } as React.CSSProperties}>
        {children}
      </div>
    </section>
  )
}
