import type { ReactNode } from 'react'
import { SideNav, type NavGroup } from '@/components/side-nav'

export function SidebarLayout({ label, groups, children }: { label: string, groups: NavGroup[], children: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-x-12 px-4 sm:px-8 lg:grid-cols-[208px_minmax(0,1fr)]">
      <SideNav label={label} groups={groups} />
      <div className="min-w-0 pt-8 pb-16 lg:pt-12">{children}</div>
    </div>
  )
}
