import Image from 'next/image'
import Link from 'next/link'

import { ArrowRightIcon, ArrowUpRightIcon, BriefcaseIcon, CheckIcon, FolderOpenIcon, PlayIcon, StarIcon, UsersIcon } from 'lucide-react'

import CourseCard from '@/components/site/CourseCard'
import { Sparkle } from '@/components/site/Doodles'
import Faq from '@/components/site/Faq'
import { CountUp, RiseWords, Scribble } from '@/components/site/motion'
import PathPlanner from '@/components/site/PathPlanner'
import { MENTORS } from '@/components/site/mentors'
import SectionHead from '@/components/site/SectionHead'
import { getCourses } from '@/lib/store'
import { courseLength } from '@/lib/types'


const wrap = 'wrap'
const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

const TOPICS = [
  { label: 'AI video editing', q: 'editing', dot: 'bg-gold' },
  { label: 'Ad reels', q: 'reel', dot: 'bg-coral' },
  { label: 'Blender + AI', q: 'blender', dot: 'bg-brand' },
  { label: 'Design', q: 'design', dot: 'bg-coral' },
  { label: 'Digital marketing', q: 'marketing', dot: 'bg-gold' }
]

const NUMBERS = [
  { to: 900, suffix: '+', label: 'Projects shipped', note: 'by the studio that teaches here, since 2017.' },
  { to: 450, suffix: '+', label: 'Clients served', note: 'from local brands to government and global organisations.' },
  { to: 4.9, suffix: '★', decimals: 1, label: 'Google rating', note: 'for Monk Media One, from real clients.' },
  { to: 10, suffix: '+', label: 'Years making media', note: 'films, ads, brands and software, from one Ahmedabad studio.' }
]

const FORMATS = [
  {
    name: 'Workshop',
    length: '',
    text: 'A focused, hands-on taster. Try a field before committing, or book one for a school or college group.',
    points: ['Small groups', 'One finished piece', 'On campus or in the studio'],
    interest: 'not-sure'
  },
  {
    name: 'Course',
    length: '3 – 6 weeks',
    text: 'The core of the Academy. Weekly sessions with a mentor, client-style briefs and honest reviews.',
    points: ['Mentor review every week', 'Portfolio-ready work', 'Mentor-signed certificate'],
    interest: 'not-sure',
    highlight: true
  },
  {
    name: 'Studio internship',
    length: 'Full time, length set with you',
    text: 'Join the team and work beside our editors and designers, the way our first intern did. School approval supported.',
    points: ['A desk and a named mentor', 'Hour logs for your school', 'Showcase at the end'],
    interest: 'studio-internship'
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
  const workshops = courses.filter(c => c.format === 'Workshop')
  const featured = courses.filter(c => c.featured).slice(0, 3)

  return (
    <div className='flex flex-col gap-32 overflow-x-clip sm:gap-40'>
      {/* ================================ HERO ================================ */}
      <section className={`${wrap} pt-8 sm:pt-14`}>
        <div className='grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10'>
          <div>
            <span className='fade-up label text-ink-soft inline-flex items-center gap-2' style={d(0)}>
              <span className='bg-brand size-1.5 rounded-full' /> Studio-taught courses · Ahmedabad
            </span>
            <h1 className='mt-6 text-[clamp(2.6rem,6.4vw,5rem)]'>
              <RiseWords text="Learn creative tech where it's" />
              <span className='rise-word relative' style={{ '--i': 5 } as React.CSSProperties}>
                <span className='accent'>actually made.</span>
                <Scribble delay='0.9s' />
              </span>
            </h1>
            <p className='fade-up text-ink-soft mt-7 max-w-lg text-base leading-relaxed sm:text-[1.075rem]' style={d(450)}>
              AI video editing, ad reels, Blender + AI, design and digital marketing, taught by the editors and artists of Monk Media One. You work on
              client-style briefs and leave with work you can show.
            </p>

            <div className='fade-up mt-9 flex flex-col gap-3 sm:flex-row' style={d(560)}>
              <Link href='/register' className='btn btn-ink btn-lg'>
                Create your free account <ArrowRightIcon className='nudge size-4' />
              </Link>
              <Link href='/courses' className='btn btn-ghost btn-lg'>
                Browse courses
              </Link>
            </div>

            <ul className='fade-up mt-5 flex flex-wrap gap-2' aria-label='Popular topics' style={d(660)}>
              {TOPICS.map(t => (
                <li key={t.label}>
                  <Link
                    href={`/courses?q=${t.q}`}
                    className='text-ink-soft hover:text-ink inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.8rem] shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors duration-200'
                  >
                    <span className={`${t.dot} size-1.5 rounded-full`} />
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className='fade-up relative mx-auto aspect-square w-full max-w-[33.75rem]' style={d(200)}>
            <div className='from-brand-tint to-gold-tint absolute inset-[7%] rounded-full bg-gradient-to-br' />
            <div className='absolute inset-[12%] overflow-hidden rounded-full'>
              <Image
                src='/img/work/8.webp'
                alt='The Monk Media One crew lighting a film set'
                fill
                priority
                sizes='(min-width: 1024px) 470px, 80vw'
                className='object-cover'
              />
            </div>
            <Sparkle className='text-ink absolute top-[5%] left-[8%] size-7' />
            <Sparkle className='text-brand absolute right-[6%] bottom-[24%] size-5' />

            <div className='float-y shadow-float absolute top-[18%] -left-1 max-w-[9.5rem] rounded-2xl bg-white p-3 sm:-left-8 sm:max-w-[13.75rem] sm:p-4'>
              <div className='flex items-center justify-between text-xs'>
                <span className='flex items-center gap-1.5 font-semibold'>
                  <span className='bg-brand grid size-5 place-items-center rounded-full text-[0.6rem] text-white'>M</span>
                  Mentor note
                </span>
                <span className='label text-ink-faint max-sm:hidden'>00:12</span>
              </div>
              <p className='mt-2 text-xs leading-snug sm:text-sm'>
                Cut on the beat, not on the word.<span className='max-sm:hidden'> Try it again from the hook.</span>
              </p>
            </div>

            <div className='float-y-slow shadow-float absolute top-[3%] right-0 rounded-2xl bg-white px-3.5 py-2.5 sm:top-[9%] sm:-right-4'>
              <div className='flex items-center gap-1.5 text-sm font-semibold'>
                <StarIcon className='fill-gold text-gold size-4' /> 4.9<span className='text-ink-soft font-normal'> Google</span>
              </div>
              <p className='text-ink-faint text-[0.7rem] max-sm:hidden'>450+ clients since 2017</p>
            </div>

            <div className='float-y shadow-float absolute right-0 bottom-[2%] left-[28%] flex items-center gap-3 rounded-2xl bg-white p-2.5 sm:bottom-[7%] sm:left-[30%] sm:p-3'>
              <span className='bg-ink grid size-9 shrink-0 place-items-center rounded-full text-white'>
                <PlayIcon className='size-3.5 fill-white' />
              </span>
              <div className='min-w-0 flex-1'>
                <p className='truncate text-xs font-semibold sm:text-sm'>Product reel · final cut</p>
                <div className='bg-shade mt-2 h-1 overflow-hidden rounded-full'>
                  <div className='bg-brand h-full w-3/4 rounded-full' />
                </div>
              </div>
              <span className='label text-ink-faint'>0:30</span>
            </div>
          </div>
        </div>

        <div className='mt-20 grid gap-3 sm:grid-cols-3 sm:gap-4'>
          {[
            { icon: BriefcaseIcon, title: 'Client-style briefs', text: 'Every project is modelled on work brands send our studio.', tone: 'bg-gold-tint', icon_: 'bg-gold text-ink' },
            { icon: UsersIcon, title: 'Mentors who ship', text: 'Taught by the people who edit, shoot and design for clients.', tone: 'bg-brand-tint', icon_: 'bg-brand text-white' },
            { icon: FolderOpenIcon, title: 'Leave with a portfolio', text: 'Finished pieces you can show, not just a certificate.', tone: 'bg-coral-tint', icon_: 'bg-coral text-white' }
          ].map((v, i) => (
            <div
              key={v.title}
              data-reveal
              style={d(i * 90)}
              className={`${v.tone} flex items-start gap-4 rounded-[1.5rem] p-6 transition-transform duration-500 ease-(--ease-quint) hover:-translate-y-1 sm:p-7`}
            >
              <span className={`${v.icon_} grid size-11 shrink-0 place-items-center rounded-xl`}>
                <v.icon className='size-5' strokeWidth={1.9} />
              </span>
              <div>
                <h3 className='text-base font-semibold'>{v.title}</h3>
                <p className='text-ink-soft mt-1 text-sm leading-relaxed'>{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================ NUMBERS ================================ */}
      <section className={wrap}>
        <SectionHead
          center
          eyebrow='The studio behind the Academy'
          title={
            <>
              You learn from a studio with <span className='accent'>a track record</span>
            </>
          }
        />
        <div data-reveal className='from-brand-tint via-shade to-gold-tint mt-14 rounded-[2rem] bg-gradient-to-br p-3 sm:p-10'>
          <dl className='grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4'>
            {NUMBERS.map((n, i) => (
              <div
                key={n.label}
                className={`flex flex-col justify-between gap-10 rounded-[1.5rem] p-6 transition-transform duration-500 ease-(--ease-quint) hover:-translate-y-1 sm:p-7 ${i ? 'shadow-soft-lg bg-white' : 'bg-ink text-white'}`}
              >
                <dt>
                  <span className='block text-base font-semibold'>{n.label}</span>
                  <span className={`mt-1 block text-sm ${i ? 'text-ink-soft' : 'text-white/60'}`}>{n.note}</span>
                </dt>
                <dd className='num text-[2.75rem] leading-none sm:text-[3.5rem]'>
                  <CountUp to={n.to} suffix={n.suffix} decimals={n.decimals} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================ STORY ================================ */}
      <section className={wrap}>
        <div className='grid items-center gap-14 lg:grid-cols-2 lg:gap-20'>
          <div>
            <SectionHead
              eyebrow='How the Academy started'
              title={
                <>
                  Curiosity was the only <span className='accent'>entry requirement.</span>
                </>
              }
              lead='A school in Ahmedabad asked its students to find real industry exposure in a field they loved. One student chose video editing, researched studios, and applied to us. He was in Grade 7.'
            />
            <p data-reveal className='text-ink-soft mt-4 max-w-xl leading-relaxed' style={d(100)}>
              With his school&apos;s approval and his parents&apos; consent, he joined our studio for a short internship, learning AI-assisted editing,
              product ad reels and Blender + AI. Then he presented his work, and our studio, at the school&apos;s public Founders&apos; Flea.
            </p>
          </div>
          <div className='grid grid-cols-2 gap-3 sm:gap-4'>
            {[
              ['founders-flea-gate.webp', "GGIS Founders' Flea entrance"],
              ['big-ideas.webp', 'Big ideas. Young minds.'],
              ['partner-wall.webp', 'Partner wall with the Monk Media One logo'],
              ['../work/20.jpg', 'A shoot in progress at the studio']
            ].map(([file, alt], i) => (
              <div key={file} data-reveal style={d(i * 90)} className={`shadow-soft overflow-hidden rounded-2xl bg-white p-1.5 ${i % 2 ? 'sm:translate-y-10' : ''}`}>
                <Image src={`/img/event/${file}`} alt={alt} width={640} height={640} className='aspect-square rounded-xl object-cover' />
              </div>
            ))}
          </div>
        </div>

        <figure data-reveal className='mx-auto mt-28 max-w-4xl text-center'>
          <blockquote className='text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.3] font-light tracking-[-0.03em]'>
            &ldquo;The company used modern technology &amp; creativity to deliver the work to the clients while keeping the same human touch
            with some icing of originality.&rdquo;
          </blockquote>
          <figcaption className='text-ink-soft mt-6 text-sm'>
            <span className='text-ink font-semibold'>Studio intern, GGIS</span> · from his handwritten reflection
          </figcaption>
        </figure>
      </section>

      {/* ================================ PATH PLANNER ================================ */}
      <section className={wrap}>
        <SectionHead
          eyebrow='Plan a path'
          title={
            <>
              Name a goal. <span className='accent'>The courses line up.</span>
            </>
          }
          lead='Pick where you want to end up. You see which courses to take, in what order, and exactly how long each one runs.'
        />
        <div data-reveal className='mt-12'>
          <PathPlanner courses={courses} />
        </div>
      </section>

      {/* ================================ FEATURED COURSES ================================ */}
      <section className={wrap}>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <SectionHead
            eyebrow='Courses'
            title={
              <>
                Start with <span className='accent'>the favourites</span>
              </>
            }
          />
          <Link href='/courses' data-reveal className='btn btn-ghost'>
            All {courses.length} courses <ArrowRightIcon className='nudge size-4' />
          </Link>
        </div>
        <div className='no-scrollbar mt-12 grid gap-5 max-sm:bleed max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:pb-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
          {featured.map((c, i) => (
            <div key={c.slug} data-reveal style={d(i * 90)} className='flex max-sm:w-[84%] max-sm:shrink-0 max-sm:snap-start'>
              <CourseCard course={c} />
            </div>
          ))}
        </div>
      </section>

      {/* ================================ MENTORS ================================ */}
      <section className={wrap}>
        <SectionHead
          eyebrow='Mentors'
          title={
            <>
              Taught by people who <span className='accent'>still do the job</span>
            </>
          }
          lead='Every mentor works on client projects at Monk Media One. You learn the way the work is really done, with the shortcuts and the standards.'
        />
        <div className='no-scrollbar mt-12 grid gap-5 max-sm:bleed max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:pb-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
          {MENTORS.map((m, i) => (
            <article
              key={m.role}
              data-reveal
              style={d((i % 3) * 80)}
              className='group shadow-soft flex flex-col rounded-[1.75rem] bg-white p-2 max-sm:w-[84%] max-sm:shrink-0 max-sm:snap-center'
            >
              <div className='bg-shade relative aspect-[16/10] overflow-hidden rounded-[1.35rem]'>
                <Image src={m.img} alt='' fill sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 84vw' className='object-cover transition-transform duration-700 ease-(--ease-quint) group-hover:scale-[1.04]' />
              </div>
              <div className='flex flex-1 flex-col p-5'>
                {m.name && <p className='text-ink-soft text-sm'>{m.name}</p>}
                <h3 className='text-xl'>{m.role}</h3>
                <p className='text-ink-soft mt-2 text-sm leading-relaxed'>{m.focus}</p>
                <ul className='mt-4 mb-6 flex flex-wrap gap-1.5' aria-label='Specialisations'>
                  {m.skills.map(k => (
                    <li key={k} className='chip bg-shade text-ink-soft'>
                      {k}
                    </li>
                  ))}
                </ul>
                <p className='border-line text-ink-soft mt-auto border-t pt-4 text-sm'>
                  Teaches{' '}
                  {m.teaches.map((t, j) => (
                    <span key={t.slug}>
                      {j > 0 && ', '}
                      <Link href={`/courses/${t.slug}`} className='text-ink hover:text-brand-ink font-semibold transition-colors duration-200'>
                        {t.label}
                      </Link>
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================ WHAT YOU CARRY OUT ================================ */}
      <section className={wrap}>
        <div className='bg-shade grid items-center gap-12 rounded-[2rem] px-6 py-12 sm:px-14 sm:py-16 lg:grid-cols-2'>
          <div>
            <SectionHead
              eyebrow='What you walk out with'
              title={
                <>
                  Work you can show, <span className='accent'>and the proof.</span>
                </>
              }
            />
            <ul className='mt-10 grid gap-6'>
              {[
                ['Portfolio pieces', 'Finished edits, reels, renders or designs, reviewed like client work.'],
                ['A mentor-signed certificate', 'Lists the course, the projects and who reviewed them.'],
                ['A way into the studio', 'Standout learners are considered for internships and projects at Monk Media One.']
              ].map(([t, text], i) => (
                <li key={t} data-reveal style={d(i * 90)} className='flex gap-4'>
                  <span className='bg-ink grid size-6 shrink-0 place-items-center rounded-full text-white'>
                    <CheckIcon className='size-3.5' />
                  </span>
                  <div>
                    <div className='text-[0.95rem] font-semibold'>{t}</div>
                    <p className='text-ink-soft mt-0.5 text-sm'>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className='shadow-float relative mx-auto w-full max-w-md rotate-[1.5deg] rounded-[1.5rem] bg-white p-7 transition-transform duration-700 ease-(--ease-quint) hover:rotate-0'>
            <div className='flex items-center justify-between'>
              <span className='label text-ink-faint'>Certificate</span>
              <span className='chip bg-brand-tint text-brand-ink'>Mentor verified</span>
            </div>
            <h3 className='mt-8 text-[1.75rem] font-medium tracking-[-0.03em]'>Product Ad Reels</h3>
            <p className='text-ink-soft text-sm'>Monk Media One Academy · Course</p>
            <dl className='border-line mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t pt-6 text-sm'>
              {[
                ['Projects', '2 of 2 reviewed'],
                ['Sessions', '8 of 8 attended'],
                ['Reviewed by', 'Studio mentor'],
                ['Issued by', 'Monk Media One']
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className='text-ink-faint text-xs'>{k}</dt>
                  <dd className='mt-0.5 font-medium'>{v}</dd>
                </div>
              ))}
            </dl>
            <div className='border-line mt-7 flex items-center justify-between border-t pt-4'>
              <span className='label text-ink-faint'>MMO-ACAD-XXXX</span>
              <svg viewBox='0 0 40 40' className='size-8' aria-hidden='true' strokeLinecap='round' strokeWidth='4.5'>
                <line x1='9' y1='30' x2='17' y2='10' stroke='#fdbd4b' />
                <line x1='17' y1='30' x2='25' y2='10' stroke='#526fff' />
                <line x1='25' y1='30' x2='33' y2='10' stroke='#ff5c5c' />
              </svg>
            </div>
            <p className='text-ink-faint mt-2 text-[0.7rem]'>Sample certificate for illustration.</p>
          </div>
        </div>
      </section>

      {/* ================================ FORMATS ================================ */}
      <section className={wrap}>
        <SectionHead
          center
          eyebrow='Formats'
          title={
            <>
              Three ways to <span className='accent'>learn with us</span>
            </>
          }
          lead='Fees depend on the format and batch. Ask us and we will share the current dates and fees.'
        />
        <div className='mt-14 grid gap-4 lg:grid-cols-3'>
          {FORMATS.map((f, i) => (
            <div
              key={f.name}
              data-reveal
              style={d(i * 90)}
              className={`flex flex-col rounded-[1.75rem] p-7 sm:p-8 ${f.highlight ? 'bg-ink text-white' : 'shadow-soft bg-white'}`}
            >
              <div className='flex items-center justify-between'>
                <h3 className='text-xl font-semibold'>{f.name}</h3>
                {f.highlight && <span className='chip bg-white/10 text-white'>Most chosen</span>}
              </div>
              {f.name === 'Workshop' ? (
                <ul className='mt-3 grid gap-1.5'>
                  {workshops.map(w => (
                    <li key={w.slug}>
                      <Link href={`/courses/${w.slug}`} className='hover:text-brand-ink flex justify-between gap-4 text-sm transition-colors duration-200'>
                        <span className='font-medium'>{w.title}</span>
                        <span className='text-ink-soft shrink-0'>
                          {courseLength(w)} · {w.hoursPerWeek} hrs / week
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={`label mt-2 ${f.highlight ? 'text-white/60' : 'text-ink-soft'}`}>{f.length}</p>
              )}
              <p className={`mt-5 text-sm leading-relaxed ${f.highlight ? 'text-white/75' : 'text-ink-soft'}`}>{f.text}</p>
              <ul className={`mt-6 grid gap-3 border-t pt-6 text-sm ${f.highlight ? 'border-white/10' : 'border-line'}`}>
                {f.points.map(p => (
                  <li key={p} className='flex items-center gap-3'>
                    <CheckIcon className={`size-4 shrink-0 ${f.highlight ? 'text-gold' : 'text-brand'}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <div className='mt-auto pt-8'>
                <Link href={`/enquire?interest=${f.interest}`} className={`btn w-full ${f.highlight ? 'bg-white text-ink hover:bg-white/90' : 'btn-ghost'}`}>
                  Ask about dates &amp; fees
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================ TRUST ================================ */}
      <section className='flex flex-col items-center gap-8'>
        <p data-reveal className='label text-ink-faint'>
          The studio has worked with
        </p>
        <div className='marquee-wrap relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]'>
          <div className='marquee flex w-max items-center'>
            {[...LOGOS, ...LOGOS].map(([file, alt], i) => (
              <Image
                key={i}
                src={`/img/logos/${file}`}
                alt={i < LOGOS.length ? alt : ''}
                aria-hidden={i >= LOGOS.length}
                width={140}
                height={56}
                className='mx-10 h-10 w-auto object-contain opacity-60 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0 sm:mx-14 sm:h-12'
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================ FAQ ================================ */}
      <section className={wrap}>
        <div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20'>
          <div>
            <SectionHead
              eyebrow='Questions'
              title={
                <>
                  Before you <span className='accent'>join</span>
                </>
              }
              lead='Anything else, ask us on WhatsApp. A real person from the studio answers.'
            />
          </div>
          <div data-reveal>
            <Faq />
          </div>
        </div>
      </section>

      {/* ================================ CTA ================================ */}
      <section className={wrap}>
        <div data-reveal className='bg-ink relative overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white sm:py-24'>
          <svg viewBox='0 0 120 120' className='pointer-events-none absolute -top-6 -right-6 w-40 opacity-90 sm:w-56' aria-hidden='true' strokeLinecap='round' strokeWidth='12'>
            <line x1='20' y1='100' x2='50' y2='20' stroke='#fdbd4b' />
            <line x1='50' y1='100' x2='80' y2='20' stroke='#526fff' />
            <line x1='80' y1='100' x2='110' y2='20' stroke='#ff5c5c' />
          </svg>
          <h2 className='mx-auto max-w-2xl text-[clamp(2rem,5vw,3.6rem)]'>
            Your first finished piece is <span className='accent text-gold'>a few weeks away.</span>
          </h2>
          <p className='mx-auto mt-6 max-w-md text-white/65'>Register free, apply for a course, and we will get back to you with a batch and a mentor.</p>
          <div className='mt-10 flex flex-col justify-center gap-3 sm:flex-row'>
            <Link href='/register' className='btn btn-lg bg-white text-ink hover:bg-white/90'>
              Create your account <ArrowRightIcon className='nudge size-4' />
            </Link>
            <Link href='/enquire' className='btn btn-lg text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)] hover:shadow-[inset_0_0_0_1px_#fff]'>
              Ask a question <ArrowUpRightIcon className='size-4' />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
