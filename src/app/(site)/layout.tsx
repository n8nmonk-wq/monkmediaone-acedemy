import type { ReactNode } from 'react'

import { MessageCircleIcon } from 'lucide-react'

import { CONTACT } from '@/components/site/data'
import SiteFooter from '@/components/site/SiteFooter'
import SiteHeader from '@/components/site/SiteHeader'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className='site flex min-h-screen w-full flex-col'>
      <a href='#main' className='bg-gold sr-only z-[60] rounded-full px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3'>
        Skip to content
      </a>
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
        className='bg-gold text-ink fixed right-4 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full shadow-[0_8px_30px_rgba(253,189,75,0.55)] transition-transform hover:scale-105'
      >
        <MessageCircleIcon className='size-6' />
      </a>
    </div>
  )
}
