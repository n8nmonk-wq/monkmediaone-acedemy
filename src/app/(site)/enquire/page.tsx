import type { Metadata } from 'next'

import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import Faq from '@/components/site/Faq'
import EnquiryForm from '@/components/site/EnquiryForm'
import { GOALS } from '@/components/site/goals'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Ask Monk Media One Academy about batch dates, fees and which course fits you.'
}

export default async function EnquirePage() {
  const courses = await getCourses()

  const options = [
    ...courses.map(c => ({ value: c.slug, label: c.title })),
    ...GOALS.map(g => ({ value: `path-${g.id}`, label: `Path: ${g.label}` })),
    { value: 'school-partnership', label: 'School / college partnership' },
    { value: 'not-sure', label: 'Not sure yet' }
  ]

  const contacts = (
    <ul className='border-line divide-line mt-12 divide-y border-y max-lg:mt-0'>
      {[
        { icon: PhoneIcon, label: CONTACT.phone, href: CONTACT.phoneHref },
        { icon: MessageCircleIcon, label: 'Chat on WhatsApp', href: CONTACT.whatsapp, external: true },
        { icon: MailIcon, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { icon: MapPinIcon, label: `${CONTACT.address} · ${CONTACT.hours}`, href: CONTACT.maps, external: true }
      ].map(c => (
        <li key={c.label}>
          <a
            href={c.href}
            {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
            className='group flex items-center gap-4 py-4'
          >
            <c.icon className='text-ink-faint group-hover:text-brand size-4 shrink-0 transition-colors duration-200' />
            <span className='text-ink-soft group-hover:text-ink text-sm transition-colors duration-200'>{c.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <section className='wrap grid gap-12 pt-10 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
        <div>
          <SectionHead
            as='h1'
            title={
              <>
                Tell us what you <span className='accent'>want to make.</span>
              </>
            }
            lead='We will send the course plan, dates and fees within one working day.'
          />
          <div className='max-lg:hidden'>{contacts}</div>
        </div>
        <div className='border-line rounded-2xl border bg-white p-6 sm:p-10'>
          <EnquiryForm options={options} />
        </div>
        <div className='lg:hidden'>{contacts}</div>
      </section>
      <section className='wrap mt-24 grid gap-8 sm:mt-32 lg:grid-cols-[1fr_2fr] lg:gap-16'>
        <SectionHead title='Common questions' />
        <Faq />
      </section>
    </>
  )
}
