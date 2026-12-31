import type { Metadata } from 'next'

import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import Faq from '@/components/site/Faq'
import EnquiryForm, { type Option } from '@/components/site/EnquiryForm'
import { GOALS } from '@/components/site/goals'
import { PlaneArt } from '@/components/site/HeroArt'
import OpenNow from '@/components/site/OpenNow'
import { PageTitle } from '@/components/site/Words'
import { getCourses } from '@/lib/store'
import { courseWord } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Ask Monk Academy about batch dates, fees and which course fits you.'
}

const GOAL_WORD: Record<string, Pick<Option, 'word' | 'motion'>> = {
  editor: { word: 'Edit', motion: 'cut' },
  marketer: { word: 'Market', motion: 'grow' },
  '3d': { word: '3D', motion: 'depth' },
  designer: { word: 'Design', motion: 'stretch' }
}

export default async function EnquirePage() {
  const courses = await getCourses()

  // Each choice has a word that plays above the form when it is picked.
  const options: Option[] = [
    ...courses.map(c => ({ value: c.slug, label: c.title, ...courseWord(c) })),
    ...GOALS.map(g => ({ value: `path-${g.id}`, label: `Path: ${g.label}`, ...GOAL_WORD[g.id] })),
    { value: 'school-partnership', label: 'School / college partnership', word: 'Campus', motion: 'story' },
    { value: 'not-sure', label: 'Not sure yet', word: 'Hello', motion: 'type' }
  ]

  const contacts = (
    <ul className='mt-10 grid gap-1 max-lg:mt-0'>
      {[
        { icon: PhoneIcon, label: CONTACT.phone, href: CONTACT.phoneHref },
        { icon: MessageCircleIcon, label: 'Chat on WhatsApp', href: CONTACT.whatsapp, external: true },
        { icon: MailIcon, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { icon: MapPinIcon, label: CONTACT.address, href: CONTACT.maps, external: true }
      ].map(c => (
        <li key={c.label}>
          <a
            href={c.href}
            {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
            className='group flex items-center gap-4 py-2.5'
          >
            <span className='contact-icon'>
              <c.icon className='size-5' strokeWidth={1.75} aria-hidden='true' />
            </span>
            <span className='text-lg font-medium'>{c.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <section className='wrap grid grid-cols-1 gap-12 pt-10 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'>
        <div>
          <PageTitle text='Tell us what you want to make.' className='!text-[clamp(2.6rem,5.2vw,5.5rem)]'>
            Tell us what you want to make. <PlaneArt at={0.7} />
          </PageTitle>
          <p className='mt-6 max-w-md text-lg leading-relaxed'>We will send the course plan, dates and fees within one working day.</p>
          <OpenNow className='mt-5 text-lg' />
          <div className='max-lg:hidden'>{contacts}</div>
        </div>
        <div className='border-line self-start overflow-hidden rounded-2xl border bg-white'>
          <EnquiryForm options={options} />
        </div>
        <div className='lg:hidden'>{contacts}</div>
      </section>
      <section className='wrap mt-24 sm:mt-32'>
        <Faq title='Common questions.' />
      </section>
    </>
  )
}
