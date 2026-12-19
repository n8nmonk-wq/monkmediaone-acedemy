import { Fragment } from 'react'

/**
 * Renders the small text format the blog editor uses:
 * blank line = new paragraph, "## " = heading, "- " lines = a list, **bold**.
 */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
  )
}

export default function Prose({ body }: { body: string }) {
  const blocks = body.replace(/\r\n/g, '\n').split(/\n{2,}/).map(b => b.trim()).filter(Boolean)

  return (
    <div className='text-ink-soft flex flex-col gap-5 text-[1.05rem] leading-[1.8]'>
      {blocks.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i} className='text-ink mt-6 text-2xl'>{b.slice(3)}</h2>
        const lines = b.split('\n')

        if (lines.every(l => l.startsWith('- '))) {
          return (
            <ul key={i} className='flex flex-col gap-2'>
              {lines.map((l, j) => (
                <li key={j} className='flex gap-3'>
                  <span className='bg-brand mt-[0.75em] size-1.5 shrink-0 rounded-full' />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          )
        }

        return <p key={i}>{inline(lines.join(' '))}</p>
      })}
    </div>
  )
}
