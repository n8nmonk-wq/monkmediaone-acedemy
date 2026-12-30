import Image from 'next/image'
import Link from 'next/link'

export default function Brand({ className = '' }: { className?: string }) {
  return (
    <Link href='/' className={`inline-flex shrink-0 items-center ${className}`} aria-label='Monk Academy home'>
      <Image src='/img/monk-academy.webp' alt='Monk Academy' width={1055} height={240} loading='eager' unoptimized className='h-9 w-auto sm:h-10' />
    </Link>
  )
}
