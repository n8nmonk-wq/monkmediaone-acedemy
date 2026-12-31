import type { CSSProperties } from 'react'

import Image from 'next/image'

import { StarIcon } from 'lucide-react'

import Count from '@/components/site/Count'

const FACTS = [
  { from: 2000, to: 2017, after: '', label: 'making client work since' },
  { from: 0, to: 900, after: '+', label: 'projects delivered' },
  { from: 0, to: 450, after: '+', label: 'clients served' }
]

const LOGOS = [
  ['Seal_of_Gujarat.webp', 'Government of Gujarat'],
  ['HDFC-Parivartan.webp', 'HDFC Parivartan'],
  ['OnePlus-Logo.webp', 'OnePlus'],
  ['colgate.png', 'Colgate'],
  ['WEF.png', 'World Economic Forum'],
  ['stanford-university.png', 'Stanford University']
]

const big = 'text-[clamp(3rem,6.4vw,7rem)] leading-none font-bold tracking-[-0.06em]'

/** The studio's own figures and clients. These describe Monk Media One, not the Academy's learners. */
export default function StudioProof() {
  return (
    <>
      <dl className='grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4'>
        {FACTS.map(f => (
          <div key={f.label} className='flex flex-col-reverse justify-end'>
            <dt className='mt-3 text-base sm:text-lg'>{f.label}</dt>
            <dd className={big}>
              <Count from={f.from} to={f.to} after={f.after} />
            </dd>
          </div>
        ))}
        <div className='flex flex-col-reverse justify-end'>
          <dt className='mt-3 flex flex-wrap items-center gap-x-3 text-base sm:text-lg'>
            rating on Google
            <span className='stars text-gold flex' aria-hidden='true'>
              {[0, 1, 2, 3, 4].map(i => (
                <StarIcon key={i} className='size-5 fill-current' style={{ '--i': i } as CSSProperties} />
              ))}
            </span>
          </dt>
          <dd className={big}>4.9</dd>
        </div>
      </dl>
      <div className='marquee bleed mt-16 lg:mt-20'>
        {[0, 1].map(n => (
          <ul key={n} aria-label={n ? undefined : 'Clients of the studio'} aria-hidden={n ? true : undefined}>
            {LOGOS.map(([file, alt]) => (
              <li key={file}>
                <Image src={`/img/logos/${file}`} alt={n ? '' : alt} width={200} height={80} className='h-12 w-auto object-contain sm:h-16' />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </>
  )
}
