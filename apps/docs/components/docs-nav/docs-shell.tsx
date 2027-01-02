import * as stylex from '@stylexjs/stylex'
import { List } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { DOC_GROUPS, DOCS, docHref } from '@/lib/docs-pages'
import { byKind, ITEMS, itemPath, itemText } from '@/lib/resources'
import { CHANGELOG } from '@/lib/site'
import { media } from '../../lib/breakpoints.stylex.ts'
import { DocsNav, type DocsNavGroup } from './docs-nav.tsx'
import { GROUP_ICONS } from './group-icons.ts'

const styles = stylex.create({
  // Not a grid on a narrow screen: in one, the bar would stick only inside its own row.
  layout: {
    display: { default: 'block', [media.desktop]: 'grid' },
    gridTemplateColumns: '248px minmax(0, 1fr)',
    alignItems: 'start',
    columnGap: 'var(--os-space-12)',
  },
  content: {
    minWidth: 0,
    paddingTop: { default: 'var(--os-space-6)', [media.desktop]: 'var(--os-space-8)' },
    paddingBottom: 'var(--os-space-16)',
  },
})

/** The docs, and the page of every item of the library: one column of pages beside them. */
export function DocsShell({ children }: { children: ReactNode }) {
  const t = useTranslations()
  const locale = useLocale()
  const groups: DocsNavGroup[] = DOC_GROUPS.map(({ group, paths }) => {
    const Icon = GROUP_ICONS[group]
    const pages = paths.map((path) => ({ href: docHref(path), title: t(`docs.pages.${path}.title`) }))
    if (group === 'resources') pages.push({ href: CHANGELOG, title: t('changelog.title') })
    const items = group === 'components'
      ? byKind().map(({ kind, items }) => ({ caption: t(`library.kinds.${kind}.title`), links: items.map((item) => ({ href: itemPath(item), title: itemText(item, locale).name })) }))
      : []
    return {
      id: group,
      title: t(`docs.groups.${group}`),
      icon: <Icon size={16} aria-hidden />,
      ...(group === 'components' && { count: ITEMS.length }),
      lists: [{ links: pages }, ...items],
    }
  })
  return (
    <div {...stylex.props(shared.container, styles.layout)}>
      <DocsNav label={t('docs.nav')} index={{ href: DOCS, title: t('docs.all'), icon: <List size={16} aria-hidden /> }} groups={groups} />
      <div {...stylex.props(styles.content)}>{children}</div>
    </div>
  )
}
