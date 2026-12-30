'use client'

import { Button, EmptyState, Input, Select } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { type CardItem, ResourceCards } from '@/components/library/resource-card'
import { type ListFilters, useListFilters } from '@/components/library/use-list-filters'
import { shared } from '@/components/shared-styles'
import { matchesSearch } from '@/lib/search'

/** Without a title when the page has only one list. */
export type CardGroup = { title?: string, description?: string, items: CardItem[] }
type Option = { value: string, label: string }
/** Without kinds or topics, the list has no such filter. */
type Lists = { groups: CardGroup[], kinds?: Option[], topics?: Option[] }

const NONE: ListFilters = { q: '', kind: '', group: '' }

const styles = stylex.create({
  browser: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)', width: '100%' },
  filters: { display: 'grid', gap: 'var(--os-space-2)' },
  fields: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-4)' },
  search: { flexGrow: 1, flexBasis: '256px', maxWidth: '400px' },
  group: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
})

function Browser({ groups, kinds = [], topics = [], filters, onChange }: Lists & { filters: ListFilters, onChange?: (part: Partial<ListFilters>) => void }) {
  const t = useTranslations('library')
  const query = filters.q
  // The address can name a filter that this list does not have.
  const kind = kinds.find(({ value }) => value === filters.kind)?.value
  const topic = topics.find(({ value }) => value === filters.group)?.value
  const found = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => (!kind || item.kind === kind) && (!topic || item.group === topic) && matchesSearch(query, `${item.name} ${item.description} ${item.keywords ?? ''} ${group.title ?? ''}`)),
    }))
    .filter(({ items }) => items.length)
  const count = found.reduce((total, { items }) => total + items.length, 0)

  return (
    <div {...stylex.props(styles.browser)}>
      <div {...stylex.props(styles.filters)}>
        <div {...stylex.props(styles.fields)}>
          <Input type="search" label={t('search')} value={query} onChange={(event) => onChange?.({ q: event.target.value })} {...stylex.props(styles.search)} />
          {kinds.length > 0 && (
            <Select label={t('kind')} value={kind ?? ''} onChange={(event) => onChange?.({ kind: event.target.value })}>
              <option value="">{t('allKinds')}</option>
              {kinds.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </Select>
          )}
          {topics.length > 0 && (
            <Select label={t('topic')} value={topic ?? ''} onChange={(event) => onChange?.({ group: event.target.value })}>
              <option value="">{t('allTopics')}</option>
              {topics.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </Select>
          )}
        </div>
        <p role="status" {...stylex.props(shared.muted)}>{t('count', { count })}</p>
      </div>
      {!count && (
        <EmptyState title={t('none')} titleAs="h2" action={<Button onClick={() => onChange?.(NONE)}>{t('clear')}</Button>}>
          {query ? t('noneText', { query }) : t('noneFilters')}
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

function FilteredBrowser(lists: Lists) {
  const [filters, change] = useListFilters()
  return <Browser {...lists} filters={filters} onChange={change} />
}

export function LibraryBrowser(lists: Lists) {
  // Only the browser knows the query. The built page has the whole list, for readers without JavaScript.
  return <Suspense fallback={<Browser {...lists} filters={NONE} />}><FilteredBrowser {...lists} /></Suspense>
}
