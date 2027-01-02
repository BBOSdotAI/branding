import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { SideNav, type NavGroup } from '@/components/side-nav'
import { DOC_GROUPS, DOCS, docHref } from '@/lib/docs-pages'
import { byKind, ITEMS, kindPath, LIBRARY } from '@/lib/resources'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  layout: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: '232px minmax(0, 1fr)' },
    columnGap: 'var(--os-space-12)',
  },
  content: {
    minWidth: 0,
    paddingTop: { default: 'var(--os-space-8)', [media.desktop]: 'var(--os-space-12)' },
    paddingBottom: 'var(--os-space-16)',
  },
})

/** The column of the library: its kinds, and the way to the docs. */
export function SidebarLayout({ label, children }: { label: string, children: ReactNode }) {
  const t = useTranslations()
  const groups: NavGroup[] = [
    {
      title: t('sections.library.title'),
      rows: [
        { href: LIBRARY, title: t('library.all'), count: ITEMS.length },
        ...byKind().map(({ kind, items }) => ({ href: kindPath(kind), title: t(`library.kinds.${kind}.title`), count: items.length })),
      ],
    },
    {
      title: t('sections.docs.title'),
      rows: [
        { href: DOCS, title: t('docs.all') },
        ...DOC_GROUPS.map(({ group, paths }) => ({ href: docHref(paths[0]), title: t(`docs.groups.${group}`) })),
      ],
    },
  ]
  return (
    <div {...stylex.props(shared.container, styles.layout)}>
      <SideNav label={label} groups={groups} />
      <div {...stylex.props(styles.content)}>{children}</div>
    </div>
  )
}
