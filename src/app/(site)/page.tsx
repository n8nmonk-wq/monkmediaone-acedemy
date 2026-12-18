import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, AwardIcon, BriefcaseIcon, FolderOpenIcon, PlayIcon, SearchIcon, StarIcon, UsersIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { Burst, CurvyArrow, Sparkle, Squiggle } from '@/components/site/Doodles'
import Faq from '@/components/site/Faq'
import PathPlanner from '@/components/site/PathPlanner'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'

export const revalidate = 60

const TOPICS = [
  { label: 'AI video editing', q: 'editing', dot: 'bg-gold' },
  { label: 'Ad reels', q: 'reel', dot: 'bg-coral' },
  { label: 'Blender + AI', q: 'blender', dot: 'bg-sapphire' },
  { label: 'Design', q: 'design', dot: 'bg-coral' },
  { label: 'Content creation', q: 'content', dot: 'bg-gold' }
]

const NUMBERS = [
  { value: '900+', label: 'Projects shipped', note: 'by the studio that teaches here, since 2017.' },
  { value: '450+', label: 'Clients served', note: 'brands, government and global organisations.' },
  { value: '4.9★', label: 'Google rating', note: 'for Monk Media One, from real clients.' },
  { value: '7 days', label: 'To a finished ad reel', note: 'for our youngest intern so far.' }
]

const MENTORS = [
  { role: 'Video editors', note: 'Cut brand films, ads and reels every week.', img: '/img/work/14.webp', courses: ['AI Video Editing', 'Product Ad Reels'] },
  { role: 'Cinematographers', note: 'Run shoots for industrial and commercial films.', img: '/img/work/1.webp', courses: ['Mobile Storytelling'] },
  { role: '3D & motion artists', note: 'Build product renders and motion for campaigns.', img: '/img/work/VideoStrategy.webp', courses: ['Blender + AI'] },
  { role: 'Designers & strategists', note: 'Shape brands and run their social channels.', img: '/img/work/22.webp', courses: ['Design & Brand Basics', 'Content Creation'] }
]

const FORMATS = [
  {
    name: 'Workshop',
    interest: 'not-sure',
    length: '1 day – 3 weeks',
    text: 'A focused, hands-on taster. Great for trying a field before committing, or for a school or college group.',
    points: ['Small groups', 'One finished piece', 'On campus or in studio']
  },
  {
    name: 'Course',
    interest: 'not-sure',
    length: '3 – 6 weeks',
    text: 'The core of the Academy. Weekly sessions with a mentor, real-style briefs and reviews.',
    points: ['Mentor reviews every week', 'Portfolio-ready work', 'Mentor-signed certificate'],
    highlight: true
  },
  {
    name: 'Studio internship',
    interest: 'studio-internship',
    length: '7 days, full time',
    text: 'Join the team for a week. The programme our first intern took, with school approval supported.',
    points: ['A desk and a named mentor', 'Hour logs for your school', 'Showcase at the end']
  }
]

const LOGOS = [
  ['Seal_of_Gujarat.webp', 'Government of Gujarat'],
  ['HDFC-Parivartan.webp', 'HDFC Parivartan'],
  ['OnePlus-Logo.webp', 'OnePlus'],
  ['colgate.png', 'Colgate'],
  ['WEF.png', 'World Economic Forum'],
  ['stanford-university.png', 'Stanford University']
]

export default async function HomePage() {
  const courses = await getCourses()
  const featured = courses.filter(c => c.featured).slice(0, 3)

  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className='relative overflow-hidden'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-16 lg:pb-24'>
          <div>
            <span className='bg-gold-soft inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase'>
              <span className='bg-gold size-1.5 rounded-full' /> Studio-taught courses · Ahmedabad
            </span>
            <h1 className='mt-5 text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] font-bold'>
              Learn creative tech where it&apos;s <span className='brush'>actually made.</span>
            </h1>
            <p className='text-ink-soft mt-6 max-w-xl text-lg leading-relaxed'>
              AI video editing, ad reels, Blender + AI and design, taught by the editors and artists of Monk Media One.
              You work on real-style briefs and leave with work you can show.
            </p>

            <form action='/courses' role='search' className='mt-8 flex max-w-lg items-center gap-2 rounded-full border border-black/10 bg-white p-1.5 pl-5 shadow-sm'>
              <SearchIcon className='text-ink-soft size-5 shrink-0' />
              <input name='q' aria-label='Search courses' placeholder='Try “reels” or “blender”' className='h-10 min-w-0 flex-1 bg-transparent text-base outline-none' />
              <button type='submit' aria-label='Search courses' className='bg-gold grid size-11 shrink-0 place-items-center rounded-full'>
                <ArrowRightIcon className='size-5' />
              </button>
            </form>

            <ul className='mt-5 flex flex-wrap gap-2' aria-label='Popular topics'>
              {TOPICS.map(t => (
                <li key={t.label}>
                  <Link href={`/courses?q=${t.q}`} className='hover:border-ink inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm'>
                    <span className={`${t.dot} size-2 rounded-full`} />
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className='relative mx-auto aspect-square w-full max-w-[520px]'>
            <div className='bg-gold absolute inset-[8%] rounded-full' />
            <div className='absolute inset-[13%] overflow-hidden rounded-full border-[6px] border-white shadow-xl'>
              <Image src='/img/work/20.jpg' alt='A Monk Media One mentor setting up a camera shot with learners' fill priority sizes='(min-width: 1024px) 480px, 90vw' className='object-cover' />
            </div>
            <Sparkle className='text-ink absolute top-[4%] left-[6%] size-9' />
            <Burst className='text-coral absolute right-[2%] bottom-[22%] size-10' />
            <Squiggle className='text-sapphire absolute top-[2%] right-[8%] w-24 max-sm:hidden' />

            <div className='float-y absolute top-[16%] -left-1 max-w-[150px] rounded-2xl bg-white p-2.5 shadow-lg sm:top-[14%] sm:-left-6 sm:max-w-[230px] sm:p-3.5'>
              <div className='flex items-center justify-between text-xs'>
                <span className='flex items-center gap-1.5 font-semibold'>
                  <span className='bg-sapphire grid size-5 place-items-center rounded-full text-[0.6rem] text-white'>M</span>
                  Mentor note
                </span>
                <span className='text-ink-soft font-mono max-sm:hidden'>00:12</span>
              </div>
              <p className='mt-1.5 text-xs leading-snug font-medium sm:mt-2 sm:text-sm'>Cut on the beat, not on the word.<span className='max-sm:hidden'> Try it again from the hook.</span></p>
            </div>

            <div className='float-y-slow absolute top-[2%] -right-1 rounded-2xl bg-white px-3 py-2 shadow-lg sm:top-[8%] sm:-right-4 sm:px-3.5 sm:py-2.5'>
              <div className='flex items-center gap-1.5 text-sm font-semibold'>
                <StarIcon className='fill-gold text-gold size-4' /> 4.9<span className='max-sm:hidden'> Google rating</span><span className='sm:hidden'> on Google</span>
              </div>
              <p className='text-ink-soft text-xs max-sm:hidden'>450+ clients · since 2017</p>
            </div>

            <div className='float-y absolute right-0 bottom-[1%] left-[30%] flex items-center gap-2.5 rounded-2xl bg-white p-2 shadow-lg sm:bottom-[6%] sm:left-[24%] sm:gap-3 sm:p-3'>
              <span className='bg-ink grid size-8 shrink-0 place-items-center rounded-full text-white sm:size-10'>
                <PlayIcon className='size-4 fill-white' />
              </span>
              <div className='min-w-0 flex-1'>
                <p className='truncate text-xs font-semibold sm:text-sm'>Product reel · final cut</p>
                <div className='mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/10'>
                  <div className='bg-gold h-full w-3/4 rounded-full' />
                </div>
              </div>
              <span className='text-ink-soft font-mono text-xs'>0:30</span>
            </div>
          </div>
        </div>

        {/* Three value props */}
        <div className='mx-auto grid max-w-7xl gap-px overflow-hidden border-y border-black/5 sm:grid-cols-3'>
          {[
            { icon: BriefcaseIcon, color: 'bg-gold-soft', title: 'Real-style briefs', text: 'Every project is modelled on work brands send our studio.' },
            { icon: UsersIcon, color: 'bg-sapphire-soft', title: 'Mentors who ship', text: 'Taught by the people who edit, shoot and design for clients.' },
            { icon: FolderOpenIcon, color: 'bg-coral-soft', title: 'Leave with a portfolio', text: 'Finished pieces you can show, not just a certificate.' }
          ].map(v => (
            <div key={v.title} className='flex gap-4 bg-white/60 p-6 sm:p-8'>
              <span className={`${v.color} grid size-11 shrink-0 place-items-center rounded-2xl`}>
                <v.icon className='size-5' />
              </span>
              <div>
                <h3 className='text-lg font-bold'>{v.title}</h3>
                <p className='text-ink-soft mt-1 text-sm leading-relaxed'>{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ NUMBERS ============================ */}
      <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
        <SectionHead center eyebrow='The studio behind the Academy' title={<>You learn from a studio with a track record</>} />
        <div className='mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {NUMBERS.map((n, i) => (
            <div key={n.label} className={`rounded-3xl p-4 sm:p-6 ${i === 0 ? 'bg-ink text-white' : 'bg-white'}`}>
              <div className='font-display text-3xl font-bold tracking-tight sm:text-5xl'>{n.value}</div>
              <div className='mt-2 text-sm font-semibold sm:mt-3 sm:text-base'>{n.label}</div>
              <p className={`mt-1 text-xs sm:text-sm ${i === 0 ? 'text-white/70' : 'text-ink-soft'}`}>{n.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ STORY ============================ */}
      <section className='bg-white'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2'>
          <div>
            <SectionHead
              eyebrow='How the Academy started'
              title={
                <>
                  Curiosity was the only <span className='brush'>entry requirement.</span>
                </>
              }
              lead='A school in Ahmedabad asked its students to find real industry exposure in a field they loved. One student chose video editing, researched studios, and applied to us. He was in Grade 7.'
            />
            <p className='text-ink-soft mt-4 leading-relaxed'>
              With his school&apos;s approval and his parents&apos; consent, he spent seven days in our studio learning AI-assisted
              editing, product ad reels and Blender + AI. Then he presented his work, and our studio, at the school&apos;s public
              Founders&apos; Flea. If he could do that in a week, imagine what a focused course does for you.
            </p>
            <Link href='/about' className='mt-6 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline'>
              Read the full story <ArrowRightIcon className='size-4' />
            </Link>
          </div>
          <div className='relative grid grid-cols-2 gap-4'>
            <CurvyArrow className='text-sapphire absolute -top-10 -left-8 w-24 max-lg:hidden' />
            {[
              ['founders-flea-gate.webp', "GGIS Founders' Flea entrance", '-rotate-2'],
              ['big-ideas.webp', 'Big ideas. Young minds.', 'sm:mt-10 rotate-2'],
              ['partner-wall.webp', 'Partner wall with the Monk Media One logo', 'rotate-1'],
              ['reflection.webp', "The intern's handwritten reflection", 'sm:mt-10 -rotate-1']
            ].map(([file, alt, cls]) => (
              <div key={file} className={`overflow-hidden rounded-2xl border-4 border-white shadow-lg ${cls}`}>
                <Image src={`/img/event/${file}`} alt={alt} width={640} height={640} className='aspect-square object-cover' />
              </div>
            ))}
          </div>
        </div>
        <div className='mx-auto max-w-4xl px-4 pb-20 sm:px-6'>
          <figure className='bg-cream relative rounded-[2rem] p-8 sm:p-12'>
            <span className='font-display text-gold absolute -top-6 left-8 text-8xl leading-none' aria-hidden='true'>
              “
            </span>
            <blockquote className='font-display text-[clamp(1.25rem,2.6vw,1.75rem)] leading-snug font-medium'>
              The part that the company used modern technology &amp; creativity to deliver the work to the clients while keeping the
              same human touch with some icing of originality.
            </blockquote>
            <figcaption className='text-ink-soft mt-5 text-sm'>
              <strong className='text-ink'>Studio intern, GGIS</strong> · from his handwritten reflection on what excited him most
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ============================ PATH PLANNER ============================ */}
      <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
        <SectionHead eyebrow='Plan a path' title='Name a goal. The courses line up.' lead='Pick where you want to end up and how many hours you can give each week. We will order the courses and estimate a finish date.' />
        <div className='mt-10'>
          <PathPlanner courses={courses} />
        </div>
      </section>

      {/* ============================ FEATURED COURSES ============================ */}
      <section className='bg-white'>
        <div className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
          <div className='flex flex-wrap items-end justify-between gap-6'>
            <SectionHead eyebrow='Courses' title='Start with the favourites' />
            <Link href='/courses' className='bg-ink inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white'>
              Browse all {courses.length} courses <ArrowRightIcon className='size-4' />
            </Link>
          </div>
          <div className='mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2 no-scrollbar'>
            {featured.map(c => (
              <div key={c.slug} className='max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start flex'>
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ MENTORS ============================ */}
      <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
        <SectionHead
          eyebrow='Mentors'
          title='Taught by people who still do the job'
          lead='Every mentor works on client projects at Monk Media One. You learn the way the work is really done, with the shortcuts and the standards.'
        />
        <div className='mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2 no-scrollbar'>
          {MENTORS.map(m => (
            <div key={m.role} className='overflow-hidden rounded-3xl bg-white max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start'>
              <div className='relative aspect-[4/3]'>
                <Image src={m.img} alt='' fill sizes='(min-width: 1024px) 25vw, 50vw' className='object-cover' />
              </div>
              <div className='p-5'>
                <h3 className='text-lg font-bold'>{m.role}</h3>
                <p className='text-ink-soft mt-1 text-sm'>{m.note}</p>
                <div className='mt-3 flex flex-wrap gap-1.5'>
                  {m.courses.map(c => (
                    <span key={c} className='bg-cream rounded-full px-2.5 py-1 text-xs font-medium'>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ WHAT YOU CARRY OUT ============================ */}
      <section className='bg-ink text-white'>
        <div className='mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2'>
          <div>
            <span className='inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase'>
              <span className='bg-gold size-1.5 rounded-full' /> What you walk out with
            </span>
            <h2 className='mt-4 text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.1] font-bold'>Work you can show, and a record that proves it</h2>
            <ul className='mt-8 grid gap-5'>
              {[
                ['Portfolio pieces', 'Finished edits, reels, renders or designs, reviewed like client work.'],
                ['A mentor-signed certificate', 'Lists the course, the projects and who reviewed them.'],
                ['A way into the studio', 'Standout learners are considered for internships and projects at Monk Media One.']
              ].map(([t, d]) => (
                <li key={t} className='flex gap-4'>
                  <AwardIcon className='text-gold mt-0.5 size-6 shrink-0' />
                  <div>
                    <div className='font-semibold'>{t}</div>
                    <p className='text-sm text-white/70'>{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className='text-ink relative mx-auto w-full max-w-md rotate-1 rounded-3xl bg-white p-7 shadow-2xl'>
            <div className='flex items-center justify-between'>
              <span className='text-ink-soft text-xs font-semibold tracking-[0.14em] uppercase'>Certificate</span>
              <span className='bg-sapphire-soft text-sapphire rounded-full px-2.5 py-1 text-xs font-semibold'>Mentor verified</span>
            </div>
            <h3 className='mt-6 text-2xl font-bold'>Product Ad Reels</h3>
            <p className='text-ink-soft text-sm'>Monk Media One Academy · Course</p>
            <dl className='mt-6 grid grid-cols-2 gap-4 text-sm'>
              <div>
                <dt className='text-ink-soft text-xs'>Projects</dt>
                <dd className='font-semibold'>2 of 2 reviewed</dd>
              </div>
              <div>
                <dt className='text-ink-soft text-xs'>Sessions</dt>
                <dd className='font-semibold'>8 of 8 attended</dd>
              </div>
              <div>
                <dt className='text-ink-soft text-xs'>Reviewed by</dt>
                <dd className='font-semibold'>Studio mentor</dd>
              </div>
              <div>
                <dt className='text-ink-soft text-xs'>Issued by</dt>
                <dd className='font-semibold'>Monk Media One</dd>
              </div>
            </dl>
            <div className='mt-6 flex items-center justify-between border-t border-black/10 pt-4'>
              <span className='font-mono text-xs'>MMO-ACAD-XXXX</span>
              <svg viewBox='0 0 40 40' className='size-8' aria-hidden='true' strokeLinecap='round' strokeWidth='4.5'>
                <line x1='9' y1='30' x2='17' y2='10' stroke='#fdbd4b' />
                <line x1='17' y1='30' x2='25' y2='10' stroke='#5170fd' />
                <line x1='25' y1='30' x2='33' y2='10' stroke='#ff5c5c' />
              </svg>
            </div>
            <p className='text-ink-soft mt-2 text-[0.7rem]'>Sample certificate for illustration.</p>
          </div>
        </div>
      </section>

      {/* ============================ FORMATS ============================ */}
      <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
        <SectionHead center eyebrow='Formats' title='Three ways to learn with us' lead='Fees depend on the format and batch. Ask us and we will share the current dates and fees.' />
        <div className='mt-12 grid gap-5 lg:grid-cols-3'>
          {FORMATS.map(f => (
            <div key={f.name} className={`flex flex-col rounded-3xl p-7 ${f.highlight ? 'bg-gold' : 'bg-white'}`}>
              <div className='flex items-center justify-between'>
                <h3 className='text-2xl font-bold'>{f.name}</h3>
                {f.highlight && <span className='bg-ink rounded-full px-3 py-1 text-xs font-semibold text-white'>Most chosen</span>}
              </div>
              <p className='mt-1 text-sm font-semibold'>{f.length}</p>
              <p className={`mt-4 text-sm leading-relaxed ${f.highlight ? 'text-ink' : 'text-ink-soft'}`}>{f.text}</p>
              <ul className='mt-5 grid gap-2.5 text-sm'>
                {f.points.map(p => (
                  <li key={p} className='flex gap-2'>
                    <span aria-hidden='true'>✦</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className='mt-auto pt-7'>
                <Link
                  href={`/enquire?interest=${f.interest}`}
                  className={`inline-flex h-12 w-full items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    f.highlight ? 'bg-ink hover:bg-ink/85 text-white' : 'border-ink hover:bg-ink border-2 hover:text-white'
                  }`}
                >
                  Ask about dates &amp; fees
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ TRUST ============================ */}
      <section className='border-y border-black/5 bg-white'>
        <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 py-10 sm:px-6'>
          <p className='text-ink-soft w-full text-center text-xs font-semibold tracking-[0.14em] uppercase'>The studio has worked with</p>
          {LOGOS.map(([file, alt]) => (
            <Image key={file} src={`/img/logos/${file}`} alt={alt} width={120} height={48} className='h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0' />
          ))}
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6'>
        <SectionHead center eyebrow='Questions' title='What people ask before they join' className='mb-10' />
        <Faq />
      </section>

      {/* ============================ CTA ============================ */}
      <section className='px-4 pb-20 sm:px-6'>
        <div className='bg-gold relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12'>
          <Sparkle className='text-ink absolute top-8 left-8 size-10 max-sm:hidden' />
          <Burst className='text-coral absolute right-10 bottom-8 size-12 max-sm:hidden' />
          <h2 className='mx-auto max-w-2xl text-[clamp(1.8rem,4.5vw,3.2rem)] leading-tight font-bold'>Your first finished piece is a few weeks away.</h2>
          <p className='mx-auto mt-4 max-w-xl text-lg'>Tell us what you want to make. We will suggest a course, a batch and a mentor.</p>
          <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
            <Link href='/enquire' className='bg-ink inline-flex h-13 items-center justify-center rounded-full px-8 font-semibold text-white'>
              Enquire now
            </Link>
            <Link href='/courses' className='border-ink inline-flex h-13 items-center justify-center rounded-full border-2 px-8 font-semibold'>
              Browse courses
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
