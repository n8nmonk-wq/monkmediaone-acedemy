// Learning paths: an ordered list of course slugs per career goal.
export const GOALS = [
  {
    id: 'editor',
    label: 'Professional video editor',
    short: 'video editor',
    blurb: 'Learn the full editing workflow, make ads to a brand brief, then add AI tools to deliver faster.',
    slugs: ['ai-video-editing', 'product-ad-reels', 'ai-tools-for-creators']
  },
  {
    id: 'marketer',
    label: 'Digital marketer',
    short: 'digital marketer',
    blurb: 'Plan campaigns, design the creative and use AI to run them well.',
    slugs: ['design-brand-basics', 'digital-marketing', 'ai-tools-for-creators']
  },
  {
    id: '3d',
    label: '3D animator',
    short: '3D animator',
    blurb: 'Build product shots in 3D and blend them into video.',
    slugs: ['design-brand-basics', 'ai-video-editing', 'blender-ai', 'ai-tools-for-creators']
  },
  {
    id: 'designer',
    label: 'Brand designer',
    short: 'brand designer',
    blurb: 'Brand identity, AI tools that speed it up, and 3D product visuals.',
    slugs: ['design-brand-basics', 'ai-tools-for-creators', 'blender-ai']
  }
] as const
