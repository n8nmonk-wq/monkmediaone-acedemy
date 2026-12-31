'use client'

import { useState } from 'react'

import { FAQS } from '@/components/site/data'
import { AwardArt, LaptopArt, PeopleArt, PinArt, SignArt, TagArt } from '@/components/site/HeroArt'

const ART = { people: PeopleArt, laptop: LaptopArt, pin: PinArt, sign: SignArt, tag: TagArt, award: AwardArt }

function QuestionArt({ art, className }: { art: string; className: string }) {
  const Art = ART[art as keyof typeof ART]

  return <Art className={className} />
}

/** Questions with one large picture that changes to match the one being read. */
export default function Faq({ title }: { title: string }) {
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(true)

  return (
    <div className='g12 gap-y-8'>
      <div className='col-span-12 lg:col-span-5'>
        <h2 className='t-title rise'>{title}</h2>
        <div key={at} className='act mt-14 pl-4 max-lg:hidden'>
          <QuestionArt art={FAQS[at].art} className='w-[clamp(12rem,20vw,24rem)]' />
        </div>
      </div>
      <div className='col-span-12 lg:col-span-7'>
        {FAQS.map((f, i) => {
          const on = open && at === i

          return (
            <div key={f.q} data-open={on} className='faq rise'>
              <h3>
                <button
                  type='button'
                  id={`faq-q-${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-${i}`}
                  onClick={() => {
                    setOpen(!on)
                    setAt(i)
                  }}
                  className='flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.125rem,1.7vw,1.75rem)] font-semibold sm:py-6'
                >
                  <span className='faq-q'>{f.q}</span>
                  <span className='faq-sign' aria-hidden='true' />
                </button>
              </h3>
              <div id={`faq-${i}`} role='region' aria-labelledby={`faq-q-${i}`} className='acc-body' inert={!on}>
                <div>
                  <div className='flex items-start gap-6 pb-7'>
                    <p className='faq-a max-w-2xl text-base leading-relaxed sm:text-lg'>{f.a}</p>
                    {on && (
                      <div className='act shrink-0 pt-1 pr-1 lg:hidden'>
                        <QuestionArt art={f.art} className='w-16 sm:w-24' />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
