import { FAQS } from '@/components/site/data'

export default function Faq() {
  return (
    <div className='mx-auto grid max-w-3xl gap-3'>
      {FAQS.map((f, i) => (
        <details key={f.q} className='group rounded-2xl border border-black/5 bg-white open:shadow-sm'>
          <summary className='flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold [&::-webkit-details-marker]:hidden'>
            <span>
              <span className='text-ink-soft mr-3 font-mono text-xs'>{String(i + 1).padStart(2, '0')}</span>
              {f.q}
            </span>
            <span className='bg-gold-soft grid size-8 shrink-0 place-items-center rounded-full text-lg transition-transform group-open:rotate-45'>+</span>
          </summary>
          <p className='text-ink-soft px-5 pb-5 leading-relaxed'>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
