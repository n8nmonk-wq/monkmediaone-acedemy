export const CATEGORIES = ['Video', '3D', 'Design', 'Social', 'AI'] as const
export const LEVELS = ['Starter', 'Builder', 'Pro'] as const
export const FORMATS = ['Studio internship', 'Course', 'Workshop'] as const
export const ENQUIRY_STATUSES = ['new', 'contacted', 'enrolled', 'closed'] as const
export const LEARNER_STAGES = [
  'School student',
  'College student',
  'Working professional',
  'Career switcher',
  'School / institution',
  'Other'
] as const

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
  modules: string[]
  outcomes: string[]
  badge?: string
  featured: boolean
  published: boolean
  updatedAt: string
}

export type Enquiry = {
  id: string
  createdAt: string
  name: string
  phone: string
  email?: string
  stage: LearnerStage
  interest: string
  message?: string
  status: EnquiryStatus
  notes?: string
}
