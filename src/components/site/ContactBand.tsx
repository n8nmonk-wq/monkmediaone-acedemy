import Link from 'next/link'

import { CONTACT } from '@/components/site/data'

/** Closing call to action: talk to the studio before choosing. */
export default function ContactBand() {
  return (
    <section className='wrap'>
      <div className='bg-ink flex flex-col gap-8 rounded-2xl px-6 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between'>
        <div className='max-w-2xl'>
          <h2 className='text-[clamp(1.6rem,3vw,2.25rem)]'>Not sure which course fits?</h2>
          <p className='mt-3 leading-relaxed text-white/75'>Tell us what you want to learn. We will suggest a course and send you the next batch date and fees.</p>
        </div>
        <div className='flex flex-col gap-3 sm:flex-row'>
          <Link href='/enquire' className='btn btn-lg text-ink bg-white hover:bg-white/90'>
            Send an enquiry
          </Link>
          <a href={CONTACT.phoneHref} className='btn btn-lg text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.35)] hover:shadow-[inset_0_0_0_1px_#fff]'>
            Call {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
