import type { ReactNode } from 'react'

import { MessageCircleIcon } from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import { RevealRoot } from '@/components/site/motion'
import SiteFooter from '@/components/site/SiteFooter'
import SiteHeader from '@/components/site/SiteHeader'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className='site flex min-h-screen w-full flex-col'>
      <a href='#main' className='btn btn-ink sr-only z-[60] focus:not-sr-only focus:fixed focus:top-3 focus:left-3'>
        Skip to content
      </a>
      <RevealRoot />
      <SiteHeader />
      <main id='main' className='flex-1'>
        {children}
      </main>
      <SiteFooter />
      <a
        href={CONTACT.whatsapp}
        target='_blank'
        rel='noopener'
        aria-label='Chat with us on WhatsApp'
        className='shadow-float fixed right-5 bottom-5 z-40 inline-flex size-13 items-center justify-center rounded-full bg-[#25d366] text-white transition-[scale] duration-500 ease-(--spring) hover:scale-105 active:scale-95'
      >
        <MessageCircleIcon className='size-6' />
      </a>
    </div>
  )
}
