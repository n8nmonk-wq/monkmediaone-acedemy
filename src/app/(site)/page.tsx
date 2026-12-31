import CareerHero from '@/components/site/CareerHero'
import CourseShelf from '@/components/site/CourseShelf'
import { GOALS } from '@/components/site/goals'
import { Closing, Compare, Questions, Statement, Studio, Work } from '@/components/site/HomeSections'
import { getCourses } from '@/lib/store'
import { courseLength, type Course } from '@/lib/types'

export default async function HomePage() {
  const courses = await getCourses()

  const careers = GOALS.map(({ id, label, short, slugs }) => {
    const steps = slugs.map(s => courses.find(c => c.slug === s)).filter((c): c is Course => Boolean(c))

    return {
      id,
      label,
      short,
      weeks: steps.reduce((n, c) => n + c.weeks, 0),
      steps: steps.map(c => ({ slug: c.slug, title: c.title, length: courseLength(c) }))
    }
  })

  return (
    <>
      <CareerHero careers={careers} />
      <Statement />
      <div className='border-line border-t'>
        <CourseShelf
          courses={courses.map(c => ({ slug: c.slug, title: c.title, summary: c.summary, category: c.category, length: courseLength(c) }))}
        />
      </div>
      <Studio />
      <Compare />
      <Work />
      <Questions />
      <Closing />
    </>
  )
}
