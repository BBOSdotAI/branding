'use client'

import { Button, EmptyState, Input } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { type CardItem, ResourceCards } from '@/components/library/resource-card'
import { shared } from '@/components/shared-styles'
import { matchesSearch } from '@/lib/search'

/** Without a title when the page has only one list. */
export type CardGroup = { title?: string, description?: string, items: CardItem[] }

const styles = stylex.create({
  browser: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)', width: '100%' },
  search: { display: 'grid', gap: 'var(--os-space-2)', maxWidth: '400px' },
  group: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
})

export function LibraryBrowser({ groups }: { groups: CardGroup[] }) {
  const t = useTranslations('library')
  const [query, setQuery] = useState('')
  const found = groups
    .map((group) => ({ ...group, items: group.items.filter(({ name, description }) => matchesSearch(query, `${name} ${description} ${group.title ?? ''}`)) }))
    .filter(({ items }) => items.length)
  const count = found.reduce((total, { items }) => total + items.length, 0)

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
      {found.map(({ title, description, items }) => (
        <section key={title ?? ''} {...stylex.props(styles.group)}>
          {title && <h2>{title}</h2>}
          {description && <p {...stylex.props(shared.muted)}>{description}</p>}
          <ResourceCards items={items} />
        </section>
      ))}
    </div>
  )
}
