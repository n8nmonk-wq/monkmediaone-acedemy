'use client'

import { useEffect, useRef, useState } from 'react'

import Image from 'next/image'
import Link from 'next/link'

// One real client product, followed through four skills. All four images are studio work for Verity.
const STEPS = [
  {
    img: '/img/story/1.webp',
    alt: 'A white gaming mouse lit from one side on a black surface',
    title: 'Give it form',
    text: 'Start with the object. Shape, material and one good light make a plain mouse worth looking at.',
    slug: 'blender-ai',
    course: 'Blender + AI'
  },
  {
    img: '/img/story/2.webp',
    alt: 'The same mouse held by a giant stone hand rising out of mist',
    title: 'Give it a scene',
    text: 'Then a hook. A stone hand rises out of the mist and holds it up, and people stop scrolling.',
    slug: 'product-ad-reels',
    course: 'Product Ad Reels'
  },
  {
    img: '/img/story/3.webp',
    alt: 'A dark poster of the mouse with an ink dragon and the word Unleash',
    title: 'Give it a look',
    text: 'Type, layout and an ink dragon turn a product into something with a character of its own.',
    slug: 'design-brand-basics',
    course: 'Design & Brand Basics'
  },
  {
    img: '/img/story/4.webp',
    alt: 'A bright blue advert for the mouse listing its features',
    title: 'Give it an audience',
    text: 'Last, the ad. Clear reasons to buy, placed in front of the people who care.',
    slug: 'digital-marketing',
    course: 'Digital Marketing'
  }
]

/** On desktop the picture stays put and changes as each step reaches the middle of the screen. On phones each step carries its own picture. */
export default function SkillStory() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const seen = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: '-50% 0px -50% 0px' }
    )

    list.current?.querySelectorAll('[data-step]').forEach(el => seen.observe(el))

    return () => seen.disconnect()
  }, [])

  return (
    <div className='grid lg:grid-cols-[min(76vh,52%)_1fr] lg:gap-[clamp(3rem,7vw,9rem)]'>
      <ol ref={list} className='flex flex-col gap-14 lg:gap-0'>
        {STEPS.map((s, i) => (
          <li
            key={s.slug}
            data-step={i}
            className={`transition-opacity duration-500 lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center ${active === i ? '' : 'lg:opacity-30'}`}
          >
            <Image src={s.img} alt={s.alt} width={1000} height={1000} sizes='92vw' className='mb-6 w-full rounded-2xl lg:hidden' />
            <h3 className='text-[clamp(2rem,4.6vw,4.5rem)] !font-light !tracking-[-0.04em]'>{s.title}</h3>
            <p className='text-ink-soft mt-4 max-w-lg text-base leading-relaxed sm:text-lg lg:text-xl'>{s.text}</p>
            <p className='mt-5'>
              <Link href={`/courses/${s.slug}`} className='link'>
                Learn this in {s.course}
              </Link>
            </p>
          </li>
        ))}
      </ol>
      <div className='max-lg:hidden lg:order-first'>
        <div className='sticky top-[calc(50vh-min(38vh,24vw)+2rem)] aspect-square w-full overflow-hidden rounded-2xl bg-black' aria-hidden='true'>
          {STEPS.map((s, i) => (
            <Image
              key={s.img}
              src={s.img}
              alt=''
              fill
              sizes='50vw'
              className={`object-cover transition-[opacity,scale] duration-700 ease-quint ${active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
