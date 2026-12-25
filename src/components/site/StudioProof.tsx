import Image from 'next/image'

const FACTS = [
  ['2017', 'making client work since'],
  ['900+', 'projects delivered'],
  ['450+', 'clients served'],
  ['4.9 / 5', 'rating on Google']
]

const LOGOS = [
  ['Seal_of_Gujarat.webp', 'Government of Gujarat'],
  ['HDFC-Parivartan.webp', 'HDFC Parivartan'],
  ['OnePlus-Logo.webp', 'OnePlus'],
  ['colgate.png', 'Colgate'],
  ['WEF.png', 'World Economic Forum'],
  ['stanford-university.png', 'Stanford University']
]

/** The studio's own figures and clients. These describe Monk Media One, not the Academy's learners. */
export default function StudioProof() {
  return (
    <>
      <dl className='border-line grid grid-cols-2 gap-x-6 gap-y-8 border-y py-8 lg:grid-cols-4'>
        {FACTS.map(([n, label]) => (
          <div key={label} className='flex flex-col-reverse justify-end'>
            <dt className='text-ink-soft mt-1 text-sm'>{label}</dt>
            <dd className='num text-3xl leading-none sm:text-4xl'>{n}</dd>
          </div>
        ))}
      </dl>
      <ul className='mt-8 grid grid-cols-3 items-center gap-x-6 gap-y-8 lg:grid-cols-6' aria-label='Clients of the studio'>
        {LOGOS.map(([file, alt]) => (
          <li key={file} className='flex justify-center'>
            <Image src={`/img/logos/${file}`} alt={alt} width={140} height={56} className='h-10 w-auto max-w-full object-contain sm:h-12' />
          </li>
        ))}
      </ul>
    </>
  )
}
