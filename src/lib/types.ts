export const CATEGORIES = ['Video', '3D', 'Design', 'Marketing', 'AI'] as const
export const LEVELS = ['Starter', 'Builder', 'Pro'] as const
export const FORMATS = ['Studio internship', 'Course', 'Workshop'] as const
export const ENQUIRY_STATUSES = ['new', 'contacted', 'enrolled', 'closed'] as const
export const LEARNER_STAGES = [
  'School student',
  'College or university student',
  'Working professional',
  'Career transition',
  'Skill development',
  'Educational institution',
  'Other'
] as const

// How a course's word moves. Each one is drawn in components/site/CourseWord.tsx.
export const MOTIONS = ['record', 'cut', 'crop', 'depth', 'story', 'stretch', 'grow', 'type'] as const
export type Motion = (typeof MOTIONS)[number]

export const MOTION_LABEL: Record<Motion, string> = {
  record: 'Camera frame',
  cut: 'Sliced in two',
  crop: 'Sliding crop',
  depth: 'Stacked in 3D',
  story: 'Story bars',
  stretch: 'Stretch handles',
  grow: 'Growing letters',
  type: 'Typing cursor'
}

export const WORD_MAX = 10

export type Category = (typeof CATEGORIES)[number]
export type Level = (typeof LEVELS)[number]
export type Format = (typeof FORMATS)[number]
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]
export type LearnerStage = (typeof LEARNER_STAGES)[number]

export type Course = {
  slug: string
  title: string
  summary: string
  description: string
  category: Category
  level: Level
  format: Format
  weeks: number
  hoursPerWeek: number
  image: string

  /** The animated word and its movement, both set in the admin. */
  word?: string
  motion?: Motion

  /** One per module: "Title | topic; topic; topic". The part after the bar is optional. */
  modules: string[]
  outcomes: string[]
  audience?: string[]
  tools?: string[]
  requirements?: string[]
  badge?: string
  featured: boolean
  published: boolean
  updatedAt: string
}

/** Splits a module line into its title and the topics it covers. */
export function parseModule(line: string) {
  const [title, ...rest] = line.split('|')

  return {
    title: title.trim(),
    topics: rest
      .join('|')
      .split(';')
      .map(t => t.trim())
      .filter(Boolean)
  }
}

// Used until a course has its own word saved from the admin.
const FIRST_WORDS: Record<string, [string, Motion]> = {
  'studio-internship': ['Shoot', 'record'],
  'ai-video-editing': ['Cut', 'cut'],
  'product-ad-reels': ['Frame', 'crop'],
  'blender-ai': ['Build', 'depth'],
  'mobile-storytelling': ['Tell', 'story'],
  'design-brand-basics': ['Shape', 'stretch'],
  'digital-marketing': ['Reach', 'grow'],
  'ai-tools-for-creators': ['Ask', 'type']
}

export function courseWord(c: Pick<Course, 'slug' | 'title' | 'word' | 'motion'>): { word: string; motion: Motion } {
  const [word, motion] = FIRST_WORDS[c.slug] ?? [c.title.split(' ')[0].slice(0, WORD_MAX), 'stretch']

  return { word: c.word || word, motion: c.motion ?? motion }
}

export const courseLength = (c: Pick<Course, 'format' | 'weeks'>) =>
  c.format === 'Studio internship' ? 'Length set with you' : `${c.weeks} ${c.weeks === 1 ? 'week' : 'weeks'}`

export type Enquiry = {
  id: string
  createdAt: string
  name: string
  phone: string
  email?: string

  /** Only on older enquiries; the contact form no longer asks. */
  stage?: LearnerStage
  interest: string
  message?: string
  status: EnquiryStatus
  notes?: string
}

export const ENROLMENT_STATUSES = ['requested', 'confirmed', 'completed', 'cancelled'] as const
export type EnrolmentStatus = (typeof ENROLMENT_STATUSES)[number]

/** A learner account. passwordHash never leaves the server. */
export type Student = {
  id: string
  createdAt: string
  name: string
  email: string
  phone: string
  stage: LearnerStage
  passwordHash: string
}

export type PublicStudent = Omit<Student, 'passwordHash'>

export type Enrolment = {
  id: string
  createdAt: string
  studentId: string
  courseSlug: string
  status: EnrolmentStatus
  note?: string
}

export type Post = {
  id: string
  createdAt: string
  slug: string
  title: string
  excerpt: string
  body: string
  cover: string
  tag: string
  published: boolean
  publishedAt: string
}
