import type { EnquiryStatus } from '@/lib/types'

export const statusStyles: Record<EnquiryStatus, string> = {
  new: 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
  contacted: 'bg-blue-100 text-blue-900 dark:bg-blue-500/20 dark:text-blue-200',
  enrolled: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200',
  closed: 'bg-muted text-muted-foreground'
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
}

export const selectClass =
  'border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-9 rounded-md border px-2.5 text-sm shadow-xs outline-none focus-visible:ring-[3px] dark:bg-input/30'
