import Link from 'next/link'

import LogoSvg from '@/assets/svg/logo'

export default function Brand({ className = '' }: { className?: string }) {
  return (
    <Link href='/' className={`inline-flex items-center gap-2 ${className}`} aria-label='Monk Media One Academy home'>
      <LogoSvg className='size-8' />
      <span className='font-display text-[1.05rem] leading-none font-bold whitespace-nowrap'>
        Monk Media One
        <span className='text-ink-soft block text-[0.62rem] font-medium tracking-[0.18em] uppercase'>Academy</span>
      </span>
    </Link>
  )
}
