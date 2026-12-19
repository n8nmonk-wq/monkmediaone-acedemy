import Link from 'next/link'

export default function NotFound() {
  return (
    <div className='site flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center'>
      <p className='label text-ink-faint'>Error 404</p>
      <h1 className='text-[clamp(2.2rem,5vw,3.5rem)]'>
        This page is <span className='accent'>not on the syllabus.</span>
      </h1>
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
