import Image from 'next/image'

import { ImageIcon, PlayIcon } from 'lucide-react'

// Until a real photo or video is supplied, a slot shows a close-up of the Monk Academy mark in one quiet tone.
const TONES = {
  gold: ['#fcefd2', '#fae0ab', '#f7d38a', '#6d4a05'],
  blue: ['#e7ebff', '#d1d9ff', '#bcc8ff', '#2f45c9'],
  coral: ['#ffe8e5', '#ffd2cd', '#ffbfb8', '#a32b26'],
  sand: ['#f0eeeb', '#e5e1dc', '#dad5ce', '#5d5852'],
  ink: ['#262422', '#312f2c', '#3c3936', '#d8d4cf']
} as const

export type Tone = keyof typeof TONES

const CROPS = ['150 830 330 220', '300 800 300 200', '420 880 260 175', '90 960 360 240', '250 930 280 187']

type Props = {
  label: string
  kind?: 'photo' | 'video'
  tone?: Tone
  crop?: number
  src?: string
  alt?: string
  sizes?: string
  className?: string
}

/** Fills its parent. Give it `src` and the real picture replaces the placeholder. */
export default function Slot({ label, kind = 'photo', tone = 'sand', crop = 0, src, alt = '', sizes = '50vw', className = '' }: Props) {
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />
  const [bg, a, b, text] = TONES[tone]
  const Icon = kind === 'video' ? PlayIcon : ImageIcon

  return (
    <div className='absolute inset-0 overflow-hidden' style={{ background: bg }}>
      <svg viewBox={CROPS[crop % CROPS.length]} preserveAspectRatio='xMidYMid slice' aria-hidden='true' className={`absolute inset-0 size-full ${className}`}>
        <g fill={a}>
          <path d='M257.5 803 323 905 241 1141 122 1198Z' />
          <path d='M387.5 803 276 1125 353 1087 387.5 1198 422 1087 499 1125Z' />
          <path d='M517.5 803 452 905 534 1141 653 1198Z' />
        </g>
        <g fill={b}>
          <path d='M291 855 323 905 241 1141 183 1169Z' />
          <path d='M387.5 803 499 1125 422 1087 387.5 1198Z' />
          <path d='M484 855 452 905 534 1141 592 1169Z' />
        </g>
      </svg>
      <p className='label absolute bottom-4 left-5 flex items-center gap-2 !font-normal' style={{ color: text }}>
        <Icon className='size-4' strokeWidth={1.75} aria-hidden='true' />
        {label}
      </p>
    </div>
  )
}
