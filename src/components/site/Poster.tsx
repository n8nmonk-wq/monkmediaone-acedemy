const RIBS = [-96, -60, -22, 22, 60, 96]

/** A glass of cutting chai, 0 to 380 tall, centred on x 0. */
function Chai() {
  return (
    <>
      <ellipse className='shade' cx='34' cy='374' rx='150' ry='17' fill='#d08a1c' opacity='.55' />
      <path d='M-130 14L-92 362Q-90 380-70 380H70Q90 380 92 362L130 14Z' fill='url(#glass)' stroke='#b98a55' strokeOpacity='.45' strokeWidth='2' />
      <path d='M-122 62L-90 340Q-88 352-74 352H74Q88 352 90 340L122 62Z' fill='url(#tea)' />
      {RIBS.map(x => (
        <path
          key={x}
          d={`M${x - 15} 178Q${x} 146 ${x + 15} 178L${x * 0.8 + 11} 348H${x * 0.8 - 11}Z`}
          fill='#fff'
          opacity={x < 0 ? 0.2 : 0.1}
        />
      ))}
      <ellipse cx='0' cy='62' rx='122' ry='21' fill='#e0a062' />
      <ellipse cx='0' cy='64' rx='106' ry='15' fill='#cd8745' />
      <g fill='#f2cfa4'>
        <circle cx='-88' cy='66' r='6' />
        <circle cx='-74' cy='72' r='4' />
        <circle cx='-97' cy='60' r='3.5' />
        <circle cx='82' cy='70' r='5' />
        <circle cx='95' cy='63' r='3.5' />
      </g>
      <path d='M-108 84L-84 326' stroke='#fff' strokeWidth='11' strokeLinecap='round' opacity='.55' />
      <path d='M108 92L98 190' stroke='#fff' strokeWidth='6' strokeLinecap='round' opacity='.4' />
      <path d='M-88 358H88' stroke='#fff' strokeWidth='5' strokeLinecap='round' opacity='.6' />
      <ellipse cx='0' cy='14' rx='130' ry='23' fill='none' stroke='#fff' strokeWidth='6' />
      <ellipse cx='0' cy='14' rx='130' ry='23' fill='none' stroke='#b98a55' strokeWidth='1.5' opacity='.7' />
    </>
  )
}

export default function Poster({ step }: { step: number }) {
  return (
    <svg className='poster' data-step={step} viewBox='0 0 1000 800' role='img' aria-label='A beginner poster for a tea stall. A mentor marks it: say less, make this bigger, one colour, be bold. It becomes a simple, striking poster that says One more? beside a large glass of chai.'>
      <defs>
        <linearGradient id='tea'>
          <stop offset='0' stopColor='#8f4415' />
          <stop offset='.28' stopColor='#c8752f' />
          <stop offset='.55' stopColor='#d98a42' />
          <stop offset='.82' stopColor='#b4621f' />
          <stop offset='1' stopColor='#803a10' />
        </linearGradient>
        <linearGradient id='glass'>
          <stop offset='0' stopColor='#fff' stopOpacity='.75' />
          <stop offset='.5' stopColor='#fff' stopOpacity='.35' />
          <stop offset='1' stopColor='#fff' stopOpacity='.65' />
        </linearGradient>
        <filter id='soft' x='-60%' y='-20%' width='220%' height='140%'>
          <feGaussianBlur stdDeviation='7' />
        </filter>
      </defs>
      <rect className='paper' width='1000' height='800' />

      <g className='junk'>
        <rect x='14' y='14' width='972' height='772' fill='none' stroke='#25a56a' strokeWidth='12' strokeDasharray='34 16' />
        <g transform='translate(190 600) rotate(-12)'>
          <path
            d={`M${Array.from({ length: 28 }, (_, i) => {
              const [r, a] = [i % 2 ? 98 : 128, (i * Math.PI) / 14]

              return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`
            }).join('L')}Z`}
            fill='#ff4fa3'
          />
          <text textAnchor='middle' y='-6' fontSize='34' fontWeight='700' fill='#fff700'>
            ONLY
          </text>
          <text textAnchor='middle' y='42' fontSize='52' fontWeight='700' fill='#fff700'>
            ₹10!!
          </text>
        </g>
      </g>

      <g className='long' textAnchor='middle' fontWeight='600'>
        <text x='500' y='130' fontSize='50' fill='#6a35c9'>
          Best Chai In Ahmedabad!!!
        </text>
        <text x='470' y='196' fontSize='32' fill='#1577d3'>
          Come and taste our special hot masala chai
        </text>
        <text x='540' y='250' fontSize='38' fill='#d3372f'>
          Fresh, tasty and made with love
        </text>
        <text x='480' y='304' fontSize='28' fill='#25a56a'>
          Open every day for you and your friends
        </text>
      </g>

      <g className='head' fontSize='196' fontWeight='700' letterSpacing='-11'>
        <text x='54' y='326'>
          One
        </text>
        <text x='54' y='510'>
          more?
        </text>
      </g>

      <g className='cup'>
        <g className='steam' fill='none' stroke='#fff' strokeWidth='20' strokeLinecap='round' filter='url(#soft)' opacity='.8'>
          <path d='M-34 28C-74-14 6-44-32-92' />
          <path d='M30 26C-4-24 70-56 28-122' />
        </g>
        <Chai />
      </g>

      <text className='foot' x='64' y='98' fontSize='34' fontWeight='600' fill='#1b1a18'>
        Cutting chai
      </text>

      <g className='pen pen-1'>
        <path pathLength='1' d='M150 190L850 172M856 176L160 246M164 250L820 236M826 240L210 306' />
        <text x='330' y='410'>
          Say less.
        </text>
      </g>
      <g className='pen pen-3'>
        <path pathLength='1' d='M700 500C790 440 900 520 884 620C870 720 730 730 684 660C640 590 660 520 730 488' />
        <text x='330' y='470'>
          Make this
        </text>
        <text x='330' y='530'>
          bigger.
        </text>
      </g>
      <g className='pen pen-5'>
        <path pathLength='1' d='M80 480C190 420 350 490 344 610C336 740 130 770 62 680C10 600 30 510 110 466' />
        <text x='356' y='742'>
          One colour.
        </text>
      </g>
      <g className='pen pen-7'>
        <path pathLength='1' d='M214 344L500 312M496 326L236 358' />
        <text x='220' y='460'>
          Be bold.
        </text>
      </g>
      <g className='pen pen-8'>
        <path pathLength='1' d='M68 690L92 716L142 654' />
        <text x='166' y='708'>
          That&apos;s it.
        </text>
      </g>
    </svg>
  )
}
