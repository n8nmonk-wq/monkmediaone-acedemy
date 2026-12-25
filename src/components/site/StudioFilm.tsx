'use client'

import { useState } from 'react'

import Image from 'next/image'

import { PlayIcon } from 'lucide-react'

/** A real studio film. YouTube loads only after someone presses play. */
export default function StudioFilm() {
  const [playing, setPlaying] = useState(false)

  return (
    <div>
      <div className='relative aspect-video w-full overflow-hidden rounded-2xl bg-black'>
        <Image src='/img/film.webp' alt='' fill sizes='(min-width: 1024px) 64vw, 92vw' className='object-cover' />
        {playing ? (
          <iframe
            src='https://www.youtube-nocookie.com/embed/vvSltXxbmjI?autoplay=1&rel=0'
            title='Paytm UPI ad film by Monk Media One'
            allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
            allowFullScreen
            className='absolute inset-0 h-full w-full'
          />
        ) : (
          <button
            type='button'
            onClick={() => setPlaying(true)}
            className='group absolute inset-0'
            aria-label='Play the Paytm UPI ad film'
          >
            <span className='text-ink ease-quint absolute bottom-4 left-4 flex size-14 items-center justify-center rounded-full bg-white transition-[scale] duration-300 group-hover:scale-110 sm:bottom-7 sm:left-7 sm:size-20'>
              <PlayIcon className='size-5 translate-x-px fill-current sm:size-7' />
            </span>
          </button>
        )}
      </div>
      <a href='https://youtu.be/vvSltXxbmjI' target='_blank' rel='noopener' className='link mt-4 inline-block text-sm'>
        Watch on YouTube
      </a>
    </div>
  )
}
