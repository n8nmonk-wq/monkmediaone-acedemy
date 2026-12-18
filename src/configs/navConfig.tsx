// Third-party Imports
import type * as Icon from 'lucide-react'

type IconName = keyof typeof Icon

export type MenuLeafSubItem = {
  label: string
  href: string
  activePath?: string
  badge?: string
  badgeClassName?: string
  target?: '_blank' | '_self' | '_parent' | '_top'
}

export type MenuGroupSubItem = {
  label: string
  childItems: MenuLeafSubItem[]
}

export type MenuSubItem = MenuLeafSubItem | MenuGroupSubItem

export type MenuItem = {
  icon: IconName
  label: string
} & (
  | {
      href: string
      badge?: string
      badgeClassName?: string
      childItems?: never
      target?: '_blank' | '_self' | '_parent' | '_top'
    }
  | {
      href?: never
      badge?: string
      badgeClassName?: string
      childItems: MenuSubItem[]
    }
)

export type NavItem = {
  groupLabel?: string
  items: MenuItem[]
}

export const navItems: NavItem[] = [
  {
    groupLabel: 'Overview',
    items: [{ icon: 'LayoutDashboard', label: 'Dashboard', href: '/admin' }]
  },
  {
    groupLabel: 'Academy',
    items: [
      { icon: 'Inbox', label: 'Enquiries', href: '/admin/enquiries' },
      { icon: 'GraduationCap', label: 'Courses', href: '/admin/courses' }
    ]
  },
  {
    groupLabel: 'Website',
    items: [{ icon: 'Globe', label: 'View public site', href: '/', target: '_blank' }]
  }
]
