import CareerWall from '@/components/site/CareerWall'
import { GOALS } from '@/components/site/goals'
import HeroReveal from '@/components/site/HeroReveal'
import { Closing, Questions, Studio, Work } from '@/components/site/HomeSections'
import { getCourses } from '@/lib/store'
import { courseLength, courseWord } from '@/lib/types'

export default async function HomePage() {
  // "Show first on the home page" in the admin puts a course at the front.
  const all = (await getCourses()).sort((a, b) => Number(b.featured) - Number(a.featured))

  const courses = all.map(c => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    length: courseLength(c),
    ...courseWord(c)
  }))

  const careers = GOALS.map(({ id, label, slugs }) => ({
    id,
    label,
    weeks: all.filter(c => (slugs as readonly string[]).includes(c.slug)).reduce((n, c) => n + c.weeks, 0),
    slugs: [...slugs]
  }))

  return (
    <>
      <HeroReveal />
      <CareerWall courses={courses} careers={careers} />
      <Studio />
      <Work />
      <Questions />
      <Closing />
    </>
  )
}
