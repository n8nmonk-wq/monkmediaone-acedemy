// Mentor profiles shown on the home page. To put a person on a card, add their `name` and swap `img` for their photo.
export const MENTORS: { role: string; name?: string; focus: string; skills: string[]; img: string; teaches: { label: string; slug: string }[] }[] = [
  {
    role: 'Video Editor',
    focus: 'Cuts brand films, ads and reels, and reviews every student edit frame by frame.',
    skills: ['Story editing', 'Colour', 'Sound design'],
    img: '/img/work/14.webp',
    teaches: [
      { label: 'AI Video Editing', slug: 'ai-video-editing' },
      { label: 'Product Ad Reels', slug: 'product-ad-reels' }
    ]
  },
  {
    role: 'Cinematographer',
    focus: 'Runs shoots for commercial and industrial films, from lighting to the final take.',
    skills: ['Camera', 'Lighting', 'Shot planning'],
    img: '/img/work/1.webp',
    teaches: [{ label: 'Mobile Storytelling', slug: 'mobile-storytelling' }]
  },
  {
    role: '3D Animator',
    focus: 'Models, lights and animates products, then blends them into live footage.',
    skills: ['Blender', 'Product rendering', 'Compositing'],
    img: '/img/work/VideoStrategy.webp',
    teaches: [{ label: 'Blender + AI', slug: 'blender-ai' }]
  },
  {
    role: 'Brand & Graphic Designer',
    focus: 'Shapes identities and campaign visuals, and teaches the reasons behind good layout.',
    skills: ['Brand identity', 'Typography', 'Layout'],
    img: '/img/work/22.webp',
    teaches: [{ label: 'Design & Brand Basics', slug: 'design-brand-basics' }]
  },
  {
    role: 'Digital Marketing Strategist',
    focus: 'Plans campaigns across social, search and paid ads, and reads the results.',
    skills: ['Social media', 'SEO', 'Paid ads'],
    img: '/img/work/social-media-marketing.webp',
    teaches: [{ label: 'Digital Marketing', slug: 'digital-marketing' }]
  },
  {
    role: 'AI Automation Engineer',
    focus: 'Builds the AI workflows the studio relies on, and shows you how to build your own.',
    skills: ['Generative AI', 'Prompting', 'Automation'],
    img: '/img/work/AiAutomation.webp',
    teaches: [{ label: 'AI Tools for Creators', slug: 'ai-tools-for-creators' }]
  }
]
