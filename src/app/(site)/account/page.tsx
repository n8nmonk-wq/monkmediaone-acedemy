import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { ArrowRightIcon, CheckCircle2Icon, LogOutIcon } from 'lucide-react'

import { PasswordForm, ProfileForm } from '@/components/site/AccountForms'
import CourseCard from '@/components/site/CourseCard'
import * as store from '@/lib/store'
import { logoutStudent } from '@/lib/student-actions'
import { currentStudent } from '@/lib/student-auth'
import type { EnrolmentStatus } from '@/lib/types'

export const metadata: Metadata = { title: 'My account', robots: { index: false } }

const STATUS: Record<EnrolmentStatus, { label: string; className: string; note: string }> = {
  requested: { label: 'Applied', className: 'bg-gold-tint text-gold-ink', note: 'We will call or WhatsApp you within one working day with batch dates and fees.' },
  confirmed: { label: 'Confirmed', className: 'bg-brand-tint text-brand-ink', note: 'You have a seat. Batch details are shared on WhatsApp.' },
  completed: { label: 'Completed', className: 'bg-leaf-tint text-leaf-ink', note: 'Well done. Your certificate is with the studio.' },
  cancelled: { label: 'Cancelled', className: 'bg-shade text-ink-soft', note: 'This application was closed. Apply again any time.' }
}

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ joined?: string }> }) {
  const student = await currentStudent()

  if (!student) redirect('/login?next=/account')

  const [{ joined }, mine, courses] = await Promise.all([searchParams, store.enrolmentsFor(student.id), store.getCourses()])
  const bySlug = new Map(courses.map(c => [c.slug, c]))
  const joinedCourse = joined ? bySlug.get(joined) : undefined
  const taken = new Set(mine.filter(e => e.status !== 'cancelled').map(e => e.courseSlug))
  const suggestions = courses.filter(c => !taken.has(c.slug)).slice(0, 3)
  const first = student.name.split(' ')[0]

  return (
    <div className='mx-auto flex w-full max-w-7xl flex-col gap-24 px-5 pt-10 sm:px-8 sm:pt-16'>
      <section>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <div className='fade-up'>
            <p className='label text-ink-soft flex items-center gap-2'>
              <span className='bg-brand size-1.5 rounded-full' /> My account
            </p>
            <h1 className='mt-5 text-[clamp(2.4rem,6vw,4rem)]'>
              Hi, <span className='accent'>{first}</span>
            </h1>
          </div>
          <form action={logoutStudent}>
            <button type='submit' className='btn btn-ghost'>
              <LogOutIcon className='size-4' /> Log out
            </button>
          </form>
        </div>

        {joinedCourse && (
          <div className='fade-up bg-leaf-tint mt-10 flex items-start gap-4 rounded-[1.5rem] p-5 sm:p-6'>
            <CheckCircle2Icon className='text-leaf-ink mt-0.5 size-5 shrink-0' />
            <p className='text-sm'>
              <span className='font-semibold'>You have applied for {joinedCourse.title}.</span>{' '}
              <span className='text-ink-soft'>Someone from the studio will call or WhatsApp you within one working day with batch dates and fees.</span>
            </p>
          </div>
        )}
      </section>

      <section>
        <h2 className='text-2xl sm:text-3xl'>
          My <span className='accent'>courses</span>
        </h2>
        {mine.length === 0 ? (
          <div className='bg-shade mt-8 flex flex-col items-start gap-5 rounded-[1.75rem] p-8 sm:p-10'>
            <p className='text-ink-soft max-w-md'>You have not applied for a course yet. Pick one and press “Apply”, and we will get in touch with dates and fees.</p>
            <Link href='/courses' className='btn btn-ink'>
              Browse courses <ArrowRightIcon className='nudge size-4' />
            </Link>
          </div>
        ) : (
          <ul className='mt-8 grid gap-4 md:grid-cols-2'>
            {mine.map(e => {
              const c = bySlug.get(e.courseSlug)
              const s = STATUS[e.status]

              return (
                <li key={e.id} className='shadow-soft flex gap-4 rounded-[1.5rem] bg-white p-3'>
                  {c && <Image src={c.image} alt='' width={160} height={160} className='size-24 shrink-0 rounded-2xl object-cover sm:size-28' />}
                  <div className='flex min-w-0 flex-col justify-center gap-2 py-1 pr-2'>
                    <span className={`chip w-fit ${s.className}`}>{s.label}</span>
                    <h3 className='truncate text-base'>
                      {c ? (
                        <Link href={`/courses/${c.slug}`} className='hover:underline'>
                          {c.title}
                        </Link>
                      ) : (
                        e.courseSlug
                      )}
                    </h3>
                    <p className='text-ink-soft text-xs leading-relaxed'>{s.note}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {suggestions.length > 0 && (
        <section>
          <div className='flex items-end justify-between gap-4'>
            <h2 className='text-2xl sm:text-3xl'>
              You might <span className='accent'>like next</span>
            </h2>
            <Link href='/courses' className='btn btn-ghost max-sm:hidden'>
              All courses <ArrowRightIcon className='nudge size-4' />
            </Link>
          </div>
          <div className='mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {suggestions.map(c => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </section>
      )}

      <section className='grid gap-6 lg:grid-cols-2'>
        <div className='shadow-soft rounded-[1.75rem] bg-white p-6 sm:p-8'>
          <h2 className='text-xl'>Profile</h2>
          <div className='mt-6'>
            <ProfileForm student={student} />
          </div>
        </div>
        <div className='shadow-soft h-fit rounded-[1.75rem] bg-white p-6 sm:p-8'>
          <h2 className='text-xl'>Password</h2>
          <div className='mt-6'>
            <PasswordForm />
          </div>
        </div>
      </section>
    </div>
  )
}
