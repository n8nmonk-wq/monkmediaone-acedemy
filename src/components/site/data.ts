export const CONTACT = {
  phone: '+91 88668 19349',
  phoneHref: 'tel:+918866819349',
  email: 'hello@monkmediaone.com',
  whatsapp: 'https://wa.me/918866819349?text=Hi%20Monk%20Academy!%20I%27d%20like%20to%20know%20more.',
  address: '1239, Sun Gravitas, Shyamal Cross Road, Shyamal, Ahmedabad 380015',
  hours: 'Mon–Sat, 10am–7pm',
  maps: 'https://maps.google.com/?q=Sun+Gravitas+Shyamal+Cross+Road+Ahmedabad'
}

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/monkmediaone/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@monkmediaone' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/monk-media-one/' },
  { label: 'Facebook', href: 'https://www.facebook.com/monkmediaone' }
]

export const NAV: { label: string; href: string; external?: boolean }[] = [
  { label: 'Courses', href: '/courses' },
  { label: 'Career paths', href: '/paths' },
  { label: 'About us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Our work', href: 'https://www.monkmediaone.in', external: true },
  { label: 'Tech services', href: 'https://www.monkmediaone.tech', external: true },
  { label: 'Contact', href: '/enquire' }
]

export const CATEGORY_STYLE: Record<string, { dot: string; chip: string }> = {
  Video: { dot: 'bg-gold', chip: 'bg-gold-tint text-gold-ink' },
  '3D': { dot: 'bg-brand', chip: 'bg-brand-tint text-brand-ink' },
  Design: { dot: 'bg-coral', chip: 'bg-coral-tint text-coral-ink' },
  Marketing: { dot: 'bg-brand', chip: 'bg-brand-tint text-brand-ink' },
  AI: { dot: 'bg-[#2f7a4b]', chip: 'bg-leaf-tint text-leaf-ink' }
}

export const FAQS = [
  {
    art: 'people',
    q: 'Who are the courses for?',
    a: 'Anyone who wants to make things people watch: school and college students, people starting a creative career, and professionals adding video, 3D or AI to their skills. Levels go by skill, not age.'
  },
  {
    art: 'laptop',
    q: 'Do I need experience or my own equipment?',
    a: 'No experience is needed for Starter courses. Studio sessions use our workstations; phone-based workshops work with any recent smartphone. Each course page lists exactly what you need.'
  },
  {
    art: 'pin',
    q: 'Where do classes happen?',
    a: 'At the Monk Media One studio on Shyamal Cross Road, Ahmedabad. Workshops for schools and colleges can run on campus.'
  },
  {
    art: 'sign',
    q: 'What about learners under 18?',
    a: 'We take written consent from a parent or guardian before anyone under 18 joins. For school-approved internships we also coordinate with the school and share hour logs and a named mentor.'
  },
  {
    art: 'tag',
    q: 'What does it cost?',
    a: 'Fees depend on the format and length. Send an enquiry and we will share the current batch dates and fees, usually within one working day.'
  },
  {
    art: 'award',
    q: 'Do I get a certificate?',
    a: 'Yes, a mentor-signed certificate with a record of what you finished. More useful: the work itself, which you keep for your portfolio.'
  }
]
