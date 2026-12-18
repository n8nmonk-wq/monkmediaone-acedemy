// Learning paths: an ordered list of course slugs per career goal.
export const GOALS = [
  {
    id: 'editor',
    label: 'Video editor',
    blurb: 'From your first cut to edits a brand would pay for.',
    slugs: ['mobile-storytelling', 'ai-video-editing', 'product-ad-reels', 'ai-tools-for-creators']
  },
  {
    id: 'creator',
    label: 'Content creator',
    blurb: 'Plan, shoot, edit and grow a page with a real strategy.',
    slugs: ['mobile-storytelling', 'design-brand-basics', 'content-creation-social', 'ai-video-editing']
  },
  {
    id: '3d',
    label: '3D & motion artist',
    blurb: 'Build product shots in 3D and blend them into video.',
    slugs: ['design-brand-basics', 'ai-video-editing', 'blender-ai', 'ai-tools-for-creators']
  },
  {
    id: 'designer',
    label: 'Brand designer',
    blurb: 'Identity, social design and the AI tools that speed it up.',
    slugs: ['design-brand-basics', 'content-creation-social', 'ai-tools-for-creators']
  }
] as const
