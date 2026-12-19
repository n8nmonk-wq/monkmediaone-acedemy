// React Imports
import type { ReactNode } from 'react'

// Next Imports
import type { Metadata } from 'next'
import { Geist, Geist_Mono, Kanit, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'

// Third-party Imports
import { NuqsAdapter } from 'nuqs/adapters/next/app'

// Component Imports
import Providers from '@/components/Providers'
import { TooltipProvider } from '@/components/ui/tooltip'

// Util Imports
import { cn } from '@/lib/utils'

// Style Imports
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

// Monk Media One brand fonts
const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'] })
const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'], style: ['italic'], weight: ['400', '500'] })
const kanit = Kanit({ variable: '--font-kanit', subsets: ['latin'], weight: ['400', '500', '600'] })

const description =
  'Learn AI video editing, product ad reels, Blender + AI, design and content creation inside a working creative studio. Courses, workshops and studio internships by Monk Media One, Ahmedabad.'

export const metadata: Metadata = {
  title: { default: 'Monk Media One Academy · Learn inside a working studio', template: '%s · Monk Media One Academy' },
  description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  icons: { icon: '/img/favicon.png' },
  openGraph: {
    title: 'Monk Media One Academy',
    description,
    type: 'website',
    siteName: 'Monk Media One Academy',
    images: [{ url: '/img/event/big-ideas.webp', width: 1280, height: 1280, alt: 'Monk Media One Academy' }]
  },
  twitter: { card: 'summary_large_image', title: 'Monk Media One Academy', description }
}

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html
      lang='en'
      className={cn(
        geistSans.variable,
        geistMono.variable,
        jakarta.variable,
        playfair.variable,
        kanit.variable,
        'flex min-h-full w-full antialiased'
      )}
      data-scroll-behavior='smooth'
      suppressHydrationWarning
    >
      <body className='flex min-h-full w-full flex-auto flex-col'>
        <NuqsAdapter>
          <Providers sidebarDefaultOpen={true}>
            <TooltipProvider>{children}</TooltipProvider>
          </Providers>
        </NuqsAdapter>
      </body>
    </html>
  )
}

export default RootLayout
