import Link from 'next/link'

import SectionHead from '@/components/site/SectionHead'
import type { Course } from '@/lib/types'

// The kind of correction each course begins with.
const NOTES: Record<string, string> = {
  'studio-internship': 'Good. Now present it.',
  'ai-video-editing': 'Cut two seconds sooner.',
  'product-ad-reels': 'Show the product first.',
  'blender-ai': 'Move the light.',
  'mobile-storytelling': 'Get closer.',
  'design-brand-basics': 'Leave more space.',
  'digital-marketing': 'Talk to one person.',
  'ai-tools-for-creators': 'Ask again, but clearer.'
}

export default function FirstNotes({ courses }: { courses: Course[] }) {
  return (
    <section className='wrap'>
      <SectionHead title='What will your first note be?' />
      <ul className='border-line mt-8 grid border-t sm:grid-cols-2 lg:grid-cols-4'>
        {courses.map(c => (
          <li key={c.slug} className='border-line border-b sm:pr-6'>
            <Link href={`/courses/${c.slug}`} className='note flex h-full flex-col justify-between gap-2 py-5 sm:gap-10 sm:py-7 lg:gap-16 lg:py-9'>
              <h3 className='text-lg sm:text-xl'>{c.title}</h3>
              <p className='w-fit font-(family-name:--font-label) text-[clamp(1.6rem,1.9vw,2.1rem)] leading-tight font-medium text-[#d62a28]'>
                {NOTES[c.slug] ?? 'Show us your first try.'}
                <svg viewBox='0 0 200 10' preserveAspectRatio='none' className='h-2.5 w-0 min-w-full' aria-hidden='true'>
                  <path d='M2 6Q50 1 100 5T198 4' fill='none' stroke='currentColor' strokeWidth='3' strokeLinecap='round' vectorEffect='non-scaling-stroke' />
                </svg>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
