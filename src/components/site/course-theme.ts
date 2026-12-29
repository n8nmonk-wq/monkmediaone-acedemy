import type { Category, Course } from '@/lib/types'

type Theme = { bg: string; fg: string }

const LIGHT = '#ffffff'
const INK = '#1b1a18'

const BY_SLUG: Record<string, Theme> = {
  'studio-internship': { bg: '#1b1a18', fg: LIGHT },
  'ai-video-editing': { bg: '#fdbd4b', fg: INK },
  'product-ad-reels': { bg: '#ff7a70', fg: INK },
  'blender-ai': { bg: '#4059ee', fg: LIGHT },
  'mobile-storytelling': { bg: '#246b41', fg: LIGHT },
  'design-brand-basics': { bg: '#ffd3cd', fg: INK },
  'digital-marketing': { bg: '#2a3da8', fg: LIGHT },
  'ai-tools-for-creators': { bg: '#d6deff', fg: INK }
}

// Courses added later in the admin take the colour of their field.
const BY_CATEGORY: Record<Category, Theme> = {
  Video: BY_SLUG['ai-video-editing'],
  '3D': BY_SLUG['blender-ai'],
  Design: BY_SLUG['design-brand-basics'],
  Marketing: BY_SLUG['digital-marketing'],
  AI: BY_SLUG['ai-tools-for-creators']
}

/** Each course keeps one colour everywhere: its cover, its page and its place on a career path. */
export const courseTheme = (c: Pick<Course, 'slug' | 'category'>): Theme => BY_SLUG[c.slug] ?? BY_CATEGORY[c.category]
