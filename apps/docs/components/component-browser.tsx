'use client'

import { Button, EmptyState, Input } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { matchesSearch } from '@/lib/search'

export type ComponentList = { title: string, description: string, components: { href: string, name: string, description: string }[] }[]

const styles = stylex.create({
  browser: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)', width: '100%' },
  search: { display: 'grid', gap: 'var(--os-space-2)', maxWidth: '400px' },
  group: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  item: { display: 'grid' },
  link: {
    display: 'grid',
    alignContent: 'start',
    gap: 'var(--os-space-2)',
    padding: 'var(--os-space-4)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'var(--os-border)', ':hover': 'var(--os-border-strong)' },
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-surface)',
    textDecoration: 'none',
    overflowWrap: 'anywhere',
  },
  name: { fontWeight: 600 },
  description: { fontSize: 'var(--os-size-ui)' },
})

export function ComponentBrowser({ groups }: { groups: ComponentList }) {
  const t = useTranslations('components')
  const [query, setQuery] = useState('')
  const found = groups
    .map((group) => ({ ...group, components: group.components.filter(({ name, description }) => matchesSearch(query, `${name} ${description} ${group.title}`)) }))
    .filter(({ components }) => components.length)
  const count = found.reduce((total, { components }) => total + components.length, 0)

  return (
    <div {...stylex.props(styles.browser)}>
      <div {...stylex.props(styles.search)}>
        <Input type="search" label={t('search')} value={query} onChange={(event) => setQuery(event.target.value)} />
        <p role="status" {...stylex.props(shared.muted)}>{t('count', { count })}</p>
      </div>
      {!count && (
        <EmptyState title={t('none')} titleAs="h2" action={<Button onClick={() => setQuery('')}>{t('clear')}</Button>}>
          {t('noneText', { query })}
        </EmptyState>
      )}
      {found.map((group) => (
        <section key={group.title} {...stylex.props(styles.group)}>
          <h2>{group.title}</h2>
          <p {...stylex.props(shared.muted)}>{group.description}</p>
          <ul {...stylex.props(styles.list)}>
            {group.components.map(({ href, name, description }) => (
              <li key={href} {...stylex.props(styles.item)}>
                <Link href={href} {...stylex.props(styles.link)}>
                  <span {...stylex.props(styles.name)}>{name}</span>
                  <span {...stylex.props(shared.muted, styles.description)}>{description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
