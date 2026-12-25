import Image from 'next/image'

// Finished client work, shown one after another. The sequence runs once and rests on the first frame.
const FRAMES = [
  ['/img/stills/design-brand-basics.webp', 'Shampoo and conditioner bottles on stone blocks in warm light, made for Veya'],
  ['/img/stills/blender-ai.webp', ''],
  ['/img/stills/digital-marketing.webp', ''],
  ['/img/stills/product-ad-reels.webp', '']
]

export default function HeroWork() {
  return (
    <div className='bg-shade relative h-full w-full overflow-hidden rounded-2xl'>
      {FRAMES.map(([src, alt], i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority={i === 0}
          sizes='(min-width: 1280px) 25vw, 40vw'
          className={`object-cover ${i ? 'hero-frame' : ''}`}
          style={i ? { animationDelay: `${i * 1.6}s` } : undefined}
        />
      ))}
    </div>
  )
}
