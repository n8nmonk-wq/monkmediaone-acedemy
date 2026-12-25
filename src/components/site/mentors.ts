// Mentor profiles shown on the home page. Add `name` to put a person's name above the designation.
export const MENTORS: { role: string; name?: string; focus: string; teaches: { label: string; slug: string }[] }[] = [
  {
    role: 'Video Editor',
    focus: 'Edits brand films, ads and reels. Teaches story editing, colour and sound.',
    teaches: [
      { label: 'AI Video Editing', slug: 'ai-video-editing' },
      { label: 'Product Ad Reels', slug: 'product-ad-reels' }
    ]
  },
  {
    role: 'Cinematographer',
    focus: 'Shoots commercial and industrial films. Teaches camera, lighting and shot planning.',
    teaches: [{ label: 'Mobile Storytelling', slug: 'mobile-storytelling' }]
  },
  {
    role: '3D Animator',
    focus: 'Models, lights and animates products. Teaches Blender, rendering and compositing.',
    teaches: [{ label: 'Blender + AI', slug: 'blender-ai' }]
  },
  {
    role: 'Brand & Graphic Designer',
    focus: 'Designs identities and campaigns. Teaches brand identity, typography and layout.',
    teaches: [{ label: 'Design & Brand Basics', slug: 'design-brand-basics' }]
  },
  {
    role: 'Digital Marketing Strategist',
    focus: 'Plans and measures campaigns. Teaches social media, SEO and paid ads.',
    teaches: [{ label: 'Digital Marketing', slug: 'digital-marketing' }]
  },
  {
    role: 'AI Automation Engineer',
    focus: 'Builds AI workflows for clients. Teaches generative AI, prompting and automation.',
    teaches: [{ label: 'AI Tools for Creators', slug: 'ai-tools-for-creators' }]
  }
]
