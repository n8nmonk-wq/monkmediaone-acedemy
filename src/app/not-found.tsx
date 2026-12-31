import Link from 'next/link'

import { Cut, PageTitle } from '@/components/site/Words'

export default function NotFound() {
  return (
    <div className='site flex min-h-screen w-full flex-col items-center justify-center gap-5 px-5 text-center'>
      <PageTitle text='404. This page was cut.' className='!text-[clamp(7rem,26vw,24rem)] !leading-none'>
        <Cut at={0.4}>404</Cut>
      </PageTitle>
      <p className='text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-[-0.04em]'>This page was cut.</p>
      <p className='text-ink-soft'>The link may be old, or the course may have moved.</p>
      <div className='mt-4 flex gap-3'>
        <Link href='/' className='btn btn-ink'>
          Home
        </Link>
        <Link href='/courses' className='btn btn-ghost'>
          Courses
        </Link>
      </div>
    </div>
  )
}
