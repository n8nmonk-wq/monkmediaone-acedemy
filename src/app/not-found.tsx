import Link from 'next/link'

export default function NotFound() {
  return (
    <div className='site flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center'>
      <p className='font-display text-gold text-7xl font-bold'>404</p>
      <h1 className='text-3xl font-bold'>This page is not on the syllabus.</h1>
      <p className='text-ink-soft'>The link may be old, or the course may have moved.</p>
      <div className='flex gap-3'>
        <Link href='/' className='bg-ink rounded-full px-6 py-3 font-semibold text-white'>
          Home
        </Link>
        <Link href='/courses' className='border-ink rounded-full border px-6 py-3 font-semibold'>
          Courses
        </Link>
      </div>
    </div>
  )
}
