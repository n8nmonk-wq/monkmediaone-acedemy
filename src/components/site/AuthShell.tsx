import type { ReactNode } from 'react'

import StudentCard from '@/components/site/StudentCard'

export default function AuthShell({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className='grid wrap items-start gap-12 pt-10 sm:pt-16 lg:grid-cols-[1fr_1fr] lg:gap-20'>
      <div>
        {title}
        <StudentCard />
      </div>
      <div className='border-line w-full rounded-2xl border bg-white p-6 sm:p-10'>{children}</div>
    </section>
  )
}
