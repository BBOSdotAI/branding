import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Three to five links, each an icon and a word: <Link href="/" aria-current="page"><House className="os-icon" aria-hidden />Home</Link>. */
export function AppDock({ className, ...props }: ComponentProps<'nav'>) {
  return <nav className={cn('os-dock', className)} aria-label="Apps" {...props} />
}
