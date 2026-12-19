import type { Metadata } from 'next'

import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import EnquiryForm from '@/components/site/EnquiryForm'
import { GOALS } from '@/components/site/goals'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Ask Monk Media One Academy about batch dates, fees and which course fits you.'
}

type Props = { searchParams: Promise<{ course?: string; interest?: string; path?: string }> }

export default async function EnquirePage({ searchParams }: Props) {
  const [sp, courses] = await Promise.all([searchParams, getCourses()])

  const options = [
    ...courses.map(c => ({ value: c.slug, label: c.title })),
    ...GOALS.map(g => ({ value: `path-${g.id}`, label: `Path: ${g.label}` })),
    { value: 'school-partnership', label: 'School / college partnership' },
    { value: 'not-sure', label: 'Not sure yet' }
  ]

  const requested = sp.course ?? sp.interest ?? (sp.path ? `path-${sp.path}` : undefined)
  const defaultInterest = options.some(o => o.value === requested) ? requested : 'not-sure'

  const contacts = (
    <ul className='border-line divide-line mt-12 divide-y border-y max-lg:mt-0'>
      {[
        { icon: PhoneIcon, label: CONTACT.phone, href: CONTACT.phoneHref },
        { icon: MessageCircleIcon, label: 'Chat on WhatsApp', href: CONTACT.whatsapp, external: true },
        { icon: MailIcon, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { icon: MapPinIcon, label: `${CONTACT.address} · ${CONTACT.hours}`, href: CONTACT.maps, external: true }
      ].map(c => (
        <li key={c.label}>
          <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener' } : {})} className='group flex items-center gap-4 py-4'>
            <c.icon className='text-ink-faint group-hover:text-brand size-4 shrink-0 transition-colors duration-200' />
            <span className='text-ink-soft group-hover:text-ink text-sm transition-colors duration-200'>{c.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <section className='mx-auto grid w-full max-w-7xl gap-12 px-5 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
      <div>
        <SectionHead
          as='h1'
          eyebrow='Enquire'
          title={
            <>
              Tell us what you <span className='accent'>want to make.</span>
            </>
          }
          lead='We will suggest the right course and batch, and share dates and fees. Most enquiries get a reply within one working day.'
        />
        <div className='max-lg:hidden'>{contacts}</div>
      </div>
      <div className='fade-up shadow-soft-lg rounded-[1.75rem] bg-white p-6 sm:p-10' style={{ '--d': '150ms' } as React.CSSProperties}>
        <EnquiryForm options={options} defaultInterest={defaultInterest} />
      </div>
      <div className='lg:hidden'>{contacts}</div>
    </section>
  )
}
