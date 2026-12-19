import type { ReactNode } from 'react'

export const inputClass =
  'bg-shade w-full rounded-xl px-4 py-3 text-[0.95rem] outline-none transition-[box-shadow,background-color] duration-200 placeholder:text-ink-faint focus:bg-white focus:ring-4 focus:ring-brand/20 aria-[invalid=true]:bg-coral-tint aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-coral/40'

export function FormField({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={id} className='text-ink-soft text-[0.8rem] font-medium'>
        {label}
      </label>
      {children}
      {error ? <p className='text-coral-ink text-xs'>{error}</p> : hint ? <p className='text-ink-faint text-xs'>{hint}</p> : null}
    </div>
  )
}
