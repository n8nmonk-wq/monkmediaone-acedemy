import Link from 'next/link'

import LogoSvg from '@/assets/svg/logo'

export default function Brand({ className = '' }: { className?: string }) {
  return (
    <Link href='/' className={`group inline-flex items-center gap-2.5 ${className}`} aria-label='Monk Media One Academy home'>
      <LogoSvg className='size-8 transition-transform duration-500 ease-(--ease-quint) group-hover:-rotate-6' />
      <span className='text-[1.02rem] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap'>
        Monk Media One
        <span className='label uppercase text-ink-soft mt-1 block text-[0.58rem] tracking-[0.24em]'>Academy</span>
      </span>
    </Link>
  )
}
