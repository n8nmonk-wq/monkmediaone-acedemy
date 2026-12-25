import type { ReactNode } from 'react'

import { CheckIcon } from 'lucide-react'

import SectionHead from '@/components/site/SectionHead'

const PERKS = ['Apply to any course in one click', 'Track your applications and batches', 'Your projects and certificates in one place']

export default function AuthShell({ title, lead, children }: { title: ReactNode; lead: string; children: ReactNode }) {
  return (
    <section className='grid wrap items-start gap-12 pt-10 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'>
      <div>
        <SectionHead as='h1' title={title} lead={lead} />
        <ul className='border-line mt-10 border-t max-lg:hidden'>
          {PERKS.map(p => (
            <li key={p} className='border-line flex items-center gap-3 border-b py-4 text-sm'>
              <CheckIcon className='text-brand size-4 shrink-0' strokeWidth={2.5} />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className='border-line border w-full rounded-2xl bg-white p-6 sm:p-10'>
        {children}
      </div>
    </section>
  )
}
