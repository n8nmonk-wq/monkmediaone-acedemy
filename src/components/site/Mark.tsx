/** The logo's three peaks. They rise into place with --go. */
export default function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox='110 790 555 420' aria-hidden='true' className={className}>
      <g className='mark-peak'>
        <path fill='#ffbd3f' d='M257.5 803 323 905 241 1141 122 1198Z' />
        <path fill='#f0af37' d='M291 855 323 905 241 1141 183 1169Z' />
      </g>
      <g className='mark-peak' style={{ '--i': 1 } as React.CSSProperties}>
        <path fill='#4468f7' d='M387.5 803 276 1125 353 1087 387.5 1198 422 1087 499 1125Z' />
        <path fill='#395aea' d='M387.5 803 499 1125 422 1087 387.5 1198Z' />
      </g>
      <g className='mark-peak' style={{ '--i': 2 } as React.CSSProperties}>
        <path fill='#ff5750' d='M517.5 803 452 905 534 1141 653 1198Z' />
        <path fill='#ee5148' d='M484 855 452 905 534 1141 592 1169Z' />
      </g>
    </svg>
  )
}
