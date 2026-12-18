// React Imports
import type { SVGAttributes } from 'react'

// Monk Media One mark: three slanted bars in gold, sapphire and coral.
const Logo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <rect width='40' height='40' rx='10' className='fill-transparent' />
      <line x1='9' y1='30' x2='17' y2='10' stroke='#fdbd4b' strokeWidth='4.5' strokeLinecap='round' />
      <line x1='17' y1='30' x2='25' y2='10' stroke='#5170fd' strokeWidth='4.5' strokeLinecap='round' />
      <line x1='25' y1='30' x2='33' y2='10' stroke='#ff5c5c' strokeWidth='4.5' strokeLinecap='round' />
    </svg>
  )
}

export default Logo
