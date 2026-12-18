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
    <ul className='mt-10 grid gap-4 max-lg:mt-0'>
      {[
        { icon: PhoneIcon, label: CONTACT.phone, href: CONTACT.phoneHref },
        { icon: MessageCircleIcon, label: 'Chat on WhatsApp', href: CONTACT.whatsapp, external: true },
        { icon: MailIcon, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { icon: MapPinIcon, label: `${CONTACT.address} · ${CONTACT.hours}`, href: CONTACT.maps, external: true }
      ].map(c => (
        <li key={c.label}>
          <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener' } : {})} className='flex items-start gap-3 hover:underline'>
            <span className='bg-gold-soft grid size-10 shrink-0 place-items-center rounded-full'>
              <c.icon className='size-4.5' />
            </span>
            <span className='pt-2 text-sm'>{c.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <section className='mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20'>
      <div>
        <SectionHead
          eyebrow='Enquire'
          title={
            <>
              Tell us what you want to <span className='brush'>make.</span>
            </>
          }
          lead='We will suggest the right course and batch, and share dates and fees. Most enquiries get a reply within one working day.'
        />
        <div className='max-lg:hidden'>{contacts}</div>
      </div>
      <div className='rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-9'>
        <EnquiryForm options={options} defaultInterest={defaultInterest} />
      </div>
      <div className='-mt-4 lg:hidden'>{contacts}</div>
    </section>
  )
}
