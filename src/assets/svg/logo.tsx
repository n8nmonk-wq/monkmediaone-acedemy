// React Imports
import type { SVGAttributes } from 'react'

// Monk Academy mark: gold and coral pages folding around a sapphire arrow. Same shapes as src/app/icon.svg.
const Logo = (props: SVGAttributes<SVGElement>) => {
  return (
    <svg width='1em' height='1em' viewBox='110 723 555 555' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path fill='#ffbd3f' d='M257.5 803 323 905 241 1141 122 1198Z' />
      <path fill='#f0af37' d='M291 855 323 905 241 1141 183 1169Z' />
      <path fill='#4468f7' d='M387.5 803 276 1125 353 1087 387.5 1198 422 1087 499 1125Z' />
      <path fill='#395aea' d='M387.5 803 499 1125 422 1087 387.5 1198Z' />
      <path fill='#ff5750' d='M517.5 803 452 905 534 1141 653 1198Z' />
      <path fill='#ee5148' d='M484 855 452 905 534 1141 592 1169Z' />
    </svg>
  )
}

export default Logo
