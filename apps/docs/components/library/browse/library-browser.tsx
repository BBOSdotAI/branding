'use client'

import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useSelectedLayoutSegment } from 'next/navigation'
import { Suspense, useMemo, useRef, useState } from 'react'
import { type Kind, KindLinks, type ToKind } from '@/components/library/browse/kind-links'
import { LibraryDeck } from '@/components/library/browse/library-deck'
import { LibraryHeader } from '@/components/library/browse/library-header'
import { LibraryResults } from '@/components/library/browse/library-results'
import { TopicChips } from '@/components/library/browse/topic-chips'
import { shared } from '@/components/shared-styles'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import type { CardItem } from '@/lib/library-cards'
import { useCardsMorph } from '@/lib/use-cards-morph'
import { type LibraryQuery, STILL, useLibraryQuery } from '@/lib/use-library-query'
import { media } from '../../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  page: { paddingTop: { default: 'var(--os-space-6)', [media.desktop]: 'var(--os-space-12)' }, paddingBottom: 'var(--os-space-8)' },
  body: { paddingTop: { default: 'var(--os-space-2)', [media.desktop]: 'var(--os-space-6)' } },
  plain: { columnWidth: '200px' },
})

type Topic = CardItem['group']
type LibraryProps = { items: CardItem[], topics: Topic[] }
type BrowserProps = { items: CardItem[], kind?: Kind, topics: Topic[], library: LibraryQuery }

function Browser({ items, kind, topics, library }: BrowserProps) {
  const t = useTranslations('library')
  const router = useRouter()
  const [pointed, setPointed] = useState<Kind | 'all'>()
  const { query, text, type, carried } = library
  const pathname = usePathname()
  const { root, morph } = useCardsMorph(`${pathname}?${query.groups}&${query.status}&${query.sort}&${query.list}`)
  const now = useRef({ library, morph })
  now.current = { library, morph }

  const choose: LibraryQuery['choose'] = (change) => morph(() => library.choose(change))
  const toggle = (topic: Topic) => choose(({ groups }) => ({ groups: topics.filter((other) => groups.includes(other) !== (other === topic)) }))
  const kinds = useMemo<{ kind?: Kind, count: number }[]>(() => [{ count: items.length }, ...[...new Set(items.map((item) => item.kind))].map((kind) => ({ kind, count: items.filter((item) => item.kind === kind).length }))], [items])
  const to = useMemo<ToKind>(() => {
    const href = (kind?: Kind) => `/library${kind ? `/${kind}` : ''}${carried}`
    return {
      href,
      go(kind) {
        // The link can be gone from the new list, and the focus with it.
        root.current!.querySelector<HTMLElement>(`#library-deck a[href*="/library${kind ? `/${kind}` : ''}"]`)!.focus({ preventScroll: true })
        now.current.morph(() => router.push(href(kind), { scroll: false }))
      },
    }
  }, [carried, router, root])
  const clear = useMemo(() => () => {
    now.current.library.type('')
    now.current.library.choose({ groups: [], status: undefined })
    document.getElementById('library-search')!.focus()
  }, [])

  return (
    <div {...stylex.props(shared.container, styles.page)}>
      <LibraryHeader kind={kind} pointed={pointed} total={kinds.find((entry) => entry.kind === kind)!.count} text={text} onType={type} />
      <div ref={root} {...stylex.props(styles.body)}>
        <LibraryDeck kinds={<KindLinks kinds={kinds} current={kind} to={to} onPoint={setPointed} />} query={query} text={text} choose={choose} />
        {topics.length > 1 && <TopicChips topics={topics} chosen={query.groups} onToggle={toggle} />}
        <LibraryResults items={items} kind={kind} query={query} to={to} onClear={clear} />
      </div>
      {!kind && (
        <noscript>
          <h2>{t('browse.everything')}</h2>
          <ul {...stylex.props(styles.plain)}>{items.map(({ id, href, name, lang }) => <li key={id}><Link href={href} lang={lang}>{name}</Link></li>)}</ul>
        </noscript>
      )}
    </div>
  )
}

const AskedBrowser = (props: Omit<BrowserProps, 'library'>) => <Browser {...props} library={useLibraryQuery(props.topics)} />

/** topics: all of them, in their order. */
export function LibraryBrowser({ items, topics }: LibraryProps) {
  const kind = (useSelectedLayoutSegment() ?? undefined) as Kind | undefined
  const own = useMemo(() => topics.filter((topic) => items.some((item) => item.group === topic && (!kind || item.kind === kind))), [items, topics, kind])
  // Only the browser knows the query. The built page has the library without one.
  return <Suspense fallback={<Browser items={items} kind={kind} topics={own} library={STILL} />}><AskedBrowser items={items} kind={kind} topics={own} /></Suspense>
}
