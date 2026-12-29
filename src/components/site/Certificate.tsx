import LogoSvg from '@/assets/svg/logo'

/** What the learner is handed at the end. Drawn as a sample, with no real name on it. */
export default function Certificate({ course, detail }: { course: string; detail: string }) {
  return (
    <figure>
      <div className='bg-shade rounded-2xl p-5 sm:p-12'>
        <div className='flex aspect-[1.42] flex-col justify-between shadow-soft-lg rounded-sm bg-white p-5 sm:p-9' aria-hidden='true'>
          <p className='flex items-center gap-2.5 text-sm leading-tight font-semibold sm:text-base'>
            <LogoSvg className='size-7 sm:size-9' />
            Monk Media One Academy
          </p>
          <div>
            <p className='text-ink-soft text-xs sm:text-sm'>Certificate of completion</p>
            <p className='mt-1 text-[clamp(1.4rem,3vw,2.75rem)] leading-tight font-light tracking-[-0.04em]'>Your name</p>
            <p className='mt-1 text-sm font-semibold sm:mt-2 sm:text-lg'>{course}</p>
          </div>
          <div className='flex items-end justify-between gap-6 text-xs sm:text-sm'>
            <p className='text-ink-soft'>{detail}</p>
            <p className='border-ink w-28 border-t pt-1.5 sm:w-40'>Your mentor</p>
          </div>
        </div>
      </div>
      <figcaption className='text-ink-soft mt-3 text-sm'>Sample certificate</figcaption>
    </figure>
  )
}
