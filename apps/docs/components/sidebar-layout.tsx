import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { SideNav, type NavGroup } from '@/components/side-nav'

const styles = stylex.create({
  layout: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', '@media (min-width: 1024px)': '208px minmax(0, 1fr)' },
    columnGap: 'var(--os-space-12)',
  },
  content: {
    minWidth: 0,
    paddingTop: { default: 'var(--os-space-8)', '@media (min-width: 1024px)': 'var(--os-space-12)' },
    paddingBottom: 'var(--os-space-16)',
  },
})

export function SidebarLayout({ label, groups, children }: { label: string, groups: NavGroup[], children: ReactNode }) {
  return (
    <div {...stylex.props(shared.container, styles.layout)}>
      <SideNav label={label} groups={groups} />
      <div {...stylex.props(styles.content)}>{children}</div>
    </div>
  )
}
