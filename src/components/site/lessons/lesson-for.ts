export type LessonId = 'light' | 'cut' | 'type'

/** Courses that open with a lesson the visitor can try. */
export const LESSON_FOR: Partial<Record<string, LessonId>> = {
  'blender-ai': 'light',
  'ai-video-editing': 'cut',
  'design-brand-basics': 'type'
}
