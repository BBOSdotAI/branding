'use client'

import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { type CardItem, ResourceCards } from '@/components/library/resource-card'
import { TopicChips } from '@/components/library/topic-chips'
import { shared } from '@/components/shared-styles'

/** Without topics the list has no filter. */
type List = { items: CardItem[], topics?: { value: string, label: string }[] }

const styles = stylex.create({
  browser: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-6)' },
})

/** The topic is in the address: a filtered list can be shared, and the Back button goes to the topic before. */
function choose(topic: string) {
  const query = new URLSearchParams(window.location.search)
  if (topic) query.set('group', topic)
  else query.delete('group')
  window.history.pushState(null, '', query.size ? `?${query}` : window.location.pathname)
}

function Browser({ items, topics = [], asked }: List & { asked?: string | null }) {
  const t = useTranslations('library')
  // The address can name a topic that this list does not have.
  const topic = topics.find(({ value }) => value === asked)?.value ?? ''
  const shown = topic ? items.filter((item) => item.group === topic) : items
  return (
    <div {...stylex.props(styles.browser)}>
      {topics.length > 0 && <TopicChips label={t('topic')} value={topic} onChange={choose} options={[{ value: '', label: t('all') }, ...topics]} />}
      <p role="status" {...stylex.props(shared.hidden)}>{t('count', { count: shown.length })}</p>
      <ResourceCards items={shown} />
    </div>
  )
}

const FilteredBrowser = (list: List) => <Browser {...list} asked={useSearchParams().get('group')} />

export function LibraryBrowser(list: List) {
  // Only the browser knows the topic. The built page has the whole list, for readers without JavaScript.
  return <Suspense fallback={<Browser {...list} />}><FilteredBrowser {...list} /></Suspense>
}
