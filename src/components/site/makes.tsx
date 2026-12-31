import type { ReactNode } from 'react'

// What each course teaches you to make, drawn as it appears on the studio screen (480 x 310).
// The learner's red piece lands at `piece` and becomes part of the work. `under` and `over` build around it.
type Make = {
  word: string
  says: string
  piece: { x: number; y: number; w: number; h: number; turn?: number }
  under?: ReactNode
  over?: ReactNode
}

const BLUE = '#526fff'
const GOLD = '#fdbd4b'
const RED = '#ff5c5c'
const INK = '#1b1a18'
const MIST = '#dfe4ff'

const at = (s: number) => ({ animationDelay: `${s}s` })

const hills = (
  <>
    <circle cx='352' cy='72' r='24' fill={GOLD} className='mk-rise' style={at(1.5)} />
    <path d='M40 194V150Q110 88 190 142T340 128T440 150V194Z' fill='#a9b8ff' className='mk-rise' style={at(1.3)} />
    <path d='M40 194V176Q140 126 240 172T440 164V194Z' fill={BLUE} className='mk-rise' style={at(1.4)} />
  </>
)

export const MAKES: Record<string, Make> = {
  'ai-video-editing': {
    word: 'videos',
    says: 'Cut, colour and caption a finished edit.',
    piece: { x: 170, y: 222, w: 118, h: 56 },
    under: (
      <>
        <rect x='40' y='22' width='400' height='172' rx='10' fill={MIST} />
        {hills}
        <rect x='40' y='214' width='400' height='72' rx='10' fill='#eceef6' />
        <rect x='48' y='222' width='116' height='56' rx='8' fill={BLUE} className='mk-left' style={at(0.1)} />
        <rect x='294' y='222' width='138' height='56' rx='8' fill={GOLD} className='mk-right' style={at(0.2)} />
      </>
    ),
    over: (
      <>
        <g className='mk-pop' style={at(2.4)}>
          <circle cx='240' cy='106' r='32' fill='#fff' />
          <path d='M231 90V122L258 106Z' fill={INK} />
        </g>
        <g className='mk-play' style={at(1.3)}>
          <path d='M48 208V292' stroke={INK} strokeWidth='4' strokeLinecap='round' />
          <circle cx='48' cy='208' r='7' fill={INK} />
        </g>
      </>
    )
  },
  'design-brand-basics': {
    word: 'logos',
    says: 'Shape, colour and type that people remember.',
    piece: { x: 52, y: 78, w: 76, h: 76 },
    under: <path d='M250 40V270' stroke='#e3e6ef' strokeWidth='2' />,
    over: (
      <>
        <circle cx='172' cy='116' r='38' fill={BLUE} className='mk-pop' style={at(1.3)} />
        <path d='M52 162H128L90 226Z' fill={GOLD} className='mk-pop' style={at(1.55)} />
        <rect x='134' y='162' width='76' height='64' rx='8' fill={INK} className='mk-pop' style={at(1.8)} />
        <g className='mk-rise' style={at(2.3)}>
          <path d='M330 74Q330 38 362 38T394 74' fill='none' stroke={INK} strokeWidth='6' />
          <path d='M292 72H432L442 270H282Z' fill='#fff' stroke={INK} strokeWidth='4' strokeLinejoin='round' />
          <rect x='322' y='128' width='36' height='36' rx='4' fill={RED} />
          <circle cx='382' cy='146' r='18' fill={BLUE} />
          <path d='M322 170H358L340 200Z' fill={GOLD} />
          <rect x='364' y='170' width='36' height='30' rx='4' fill={INK} />
        </g>
      </>
    )
  },
  'product-ad-reels': {
    word: 'ads',
    says: 'Shoot a product and edit a reel that sells it.',
    piece: { x: 176, y: 220, w: 128, h: 52 },
    under: (
      <>
        <rect x='158' y='10' width='164' height='290' rx='22' fill={INK} />
        <rect x='166' y='18' width='148' height='274' rx='15' fill={MIST} />
        <circle cx='240' cy='122' r='62' fill='#fff' className='mk-pop' style={at(1.2)} />
        <g className='mk-rise' style={at(1.4)}>
          <rect x='228' y='54' width='24' height='26' rx='5' fill={GOLD} />
          <path d='M226 82H254Q256 98 268 106V186Q268 196 258 196H222Q212 196 212 186V106Q224 98 226 82Z' fill={BLUE} />
          <rect x='212' y='128' width='56' height='36' fill='#fff' />
          <circle cx='240' cy='146' r='9' fill={GOLD} />
        </g>
      </>
    ),
    over: (
      <>
        <text x='240' y='254' textAnchor='middle' fontSize='23' fontWeight='700' fill='#fff' className='mk-pop' style={at(1.2)}>
          Buy now
        </text>
        {[
          [368, 92, 1.1, 2],
          [404, 158, 0.8, 2.25],
          [360, 204, 0.65, 2.5],
          [106, 118, 0.9, 2.35],
          [74, 190, 0.65, 2.6]
        ].map(([x, y, k, d]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d='M0 18C-34-4-20-30 0-14C20-30 34-4 0 18Z' fill={RED} className='mk-pop' style={at(d)} />
          </g>
        ))}
      </>
    )
  },
  'blender-ai': {
    word: '3D models',
    says: 'Model a product, light it and put it in a video.',
    piece: { x: 142, y: 116, w: 140, h: 140 },
    under: (
      <>
        <path d='M0 256H480M0 288H480M60 310L130 232M170 310L200 232M290 310L280 232M410 310L350 232' stroke='#dadeeb' strokeWidth='2' />
        <path d='M282 256L342 208L420 232L330 270H150Z' fill='#c9cfe2' className='mk-pop' style={at(2.3)} />
        <path d='M142 116L202 68H342L282 116M342 68V208L282 256' fill='none' stroke={BLUE} strokeWidth='3' strokeDasharray='7 7' className='mk-out' style={at(1.6)} />
      </>
    ),
    over: (
      <>
        <path d='M142 116H282V256H142Z' fill={RED} className='mk-show' style={at(1.1)} />
        <path d='M142 116L202 68H342L282 116Z' fill='#ff9a94' className='mk-drop' style={at(1.25)} />
        <path d='M282 116L342 68V208L282 256Z' fill='#d93f41' className='mk-right' style={at(1.55)} />
        <path d='M197 116L257 68H287L227 116V160L212 150L197 160Z' fill={GOLD} className='mk-drop' style={at(1.95)} />
      </>
    )
  },
  'mobile-storytelling': {
    word: 'films',
    says: 'Plan, shoot and edit a short film on your phone.',
    piece: { x: 112, y: 116, w: 256, h: 152 },
    over: (
      <>
        <g className='mk-pop' style={at(1.15)}>
          <rect x='134' y='178' width='96' height='12' rx='6' fill='#fff' />
          <rect x='134' y='204' width='150' height='12' rx='6' fill='#fff' opacity='.6' />
          <rect x='134' y='230' width='64' height='12' rx='6' fill='#fff' opacity='.6' />
          <path d='M314 196V242L350 219Z' fill='#fff' />
        </g>
        <g className='mk-pop' style={at(1.2)}>
          <rect x='112' y='116' width='256' height='36' fill={INK} />
          <path d='M136 116H170L154 152H120ZM204 116H238L222 152H188ZM272 116H306L290 152H256ZM340 116H368V130L358 152H324Z' fill='#fff' />
        </g>
        <g className='mk-clap'>
          <rect x='112' y='78' width='256' height='36' rx='4' fill={INK} />
          <path d='M120 78H154L170 114H136ZM188 78H222L238 114H204ZM256 78H290L306 114H272ZM324 78H358L368 100V114H340Z' fill='#fff' />
        </g>
      </>
    )
  },
  'digital-marketing': {
    word: 'campaigns',
    says: 'Plan the posts and ads, then read the results.',
    piece: { x: 52, y: 58, w: 132, h: 124 },
    under: (
      <>
        <rect x='40' y='46' width='156' height='214' rx='14' fill='#fff' stroke='#dde1ee' strokeWidth='2' />
        <path d='M236 262H448' stroke={INK} strokeWidth='4' strokeLinecap='round' />
        {[40, 74, 116, 176].map((h, i) => (
          <rect key={h} x={246 + i * 50} y={258 - h} width='38' height={h} rx='6' fill={i === 3 ? BLUE : '#bcc8ff'} className='mk-grow' style={at(1.5 + i * 0.25)} />
        ))}
      </>
    ),
    over: (
      <>
        <path d='M100 100V140L134 120Z' fill='#fff' className='mk-pop' style={at(1.15)} />
        <path d='M70 224C44 207 55 188 70 200C85 188 96 207 70 224Z' fill={RED} className='mk-pop' style={at(1.3)} />
        <rect x='106' y='198' width='74' height='10' rx='5' fill='#cfd4e4' />
        <rect x='106' y='216' width='46' height='10' rx='5' fill='#e2e5ef' />
        <path d='M262 190L312 156L362 112L418 50' fill='none' stroke={GOLD} strokeWidth='6' strokeLinecap='round' strokeLinejoin='round' pathLength='1' className='mk-draw' style={at(2)} />
        <circle cx='418' cy='50' r='11' fill={GOLD} className='mk-pop' style={at(2.8)} />
      </>
    )
  },
  'ai-tools-for-creators': {
    word: 'AI images',
    says: 'Turn a sentence into a picture, a voice or a video.',
    piece: { x: 270, y: 84, w: 68, h: 68, turn: 45 },
    under: (
      <>
        <rect x='40' y='20' width='400' height='46' rx='23' fill='#fff' stroke='#cfd6f5' strokeWidth='2' />
        <text x='64' y='50' fontSize='20' fontWeight='600' fill={INK} className='mk-type'>
          A red kite over the sea
        </text>
        <rect x='40' y='82' width='400' height='206' rx='12' fill={MIST} className='mk-pop' style={at(1)} />
        <circle cx='118' cy='138' r='26' fill={GOLD} className='mk-rise' style={at(1.4)} />
        <path d='M40 226Q90 208 140 226T240 226T340 226T440 226V276Q440 288 428 288H52Q40 288 40 276Z' fill='#8fa2ff' className='mk-rise' style={at(1.2)} />
        <path d='M40 252Q90 236 140 252T240 252T340 252T440 252V276Q440 288 428 288H52Q40 288 40 276Z' fill={BLUE} className='mk-rise' style={at(1.3)} />
      </>
    ),
    over: (
      <>
        <path d='M304 166Q320 190 296 206T290 240' fill='none' stroke={INK} strokeWidth='3' strokeLinecap='round' pathLength='1' className='mk-draw' style={at(1.8)} />
        <path d='M256 118H352M304 70V166' stroke='#fff' strokeWidth='3' className='mk-pop' style={at(1.5)} />
      </>
    )
  },
  'studio-internship': {
    word: 'showreels',
    says: 'Work beside us in the studio and leave with a reel.',
    piece: { x: 40, y: 28, w: 262, h: 172 },
    under: (
      <>
        <rect x='314' y='28' width='126' height='80' rx='10' fill={BLUE} className='mk-right' style={at(1.3)} />
        <rect x='314' y='120' width='126' height='80' rx='10' fill={GOLD} className='mk-right' style={at(1.5)} />
        <rect x='40' y='214' width='126' height='70' rx='10' fill='#a9b8ff' className='mk-rise' style={at(1.7)} />
        <rect x='178' y='214' width='124' height='70' rx='10' fill={INK} className='mk-rise' style={at(1.85)} />
        <rect x='314' y='214' width='126' height='70' rx='10' fill='#ffb0ac' className='mk-rise' style={at(2)} />
      </>
    ),
    over: (
      <g className='mk-pop' style={at(2.5)}>
        <circle cx='171' cy='114' r='36' fill='#fff' />
        <path d='M161 96V132L191 114Z' fill={INK} />
      </g>
    )
  }
}
