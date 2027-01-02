import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { memo, useMemo, useState } from 'react'
import { ItemCards } from '@/components/library/browse/item-cards'
import { ItemRows } from '@/components/library/browse/item-rows'
import { type Kind, KindLink, type ToKind } from '@/components/library/browse/kind-links'
import { NoResults } from '@/components/library/browse/no-results'
import { QuickLook } from '@/components/library/browse/quick-look'
import { shared } from '@/components/shared-styles'
import type { CardItem } from '@/lib/library-cards'
import { overviewOf } from '@/lib/library-overview'
import { findItems, type Query } from '@/lib/library-query'
import { media } from '../../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  results: { paddingTop: 'var(--os-space-6)' },
  part: { paddingBottom: 'var(--os-space-12)' },
  head: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr) auto', [media.tablet]: 'auto minmax(0, 1fr) auto' },
    alignItems: 'baseline',
    columnGap: '12px',
    paddingBottom: 'var(--os-space-4)',
  },
  title: { fontSize: '26px', letterSpacing: '-0.02em' },
  text: { gridColumn: { default: '1 / -1', [media.tablet]: 'auto' }, gridRow: { default: '2', [media.tablet]: 'auto' } },
  all: { gridColumn: '-2', gridRow: '1', alignSelf: 'center' },
  count: { paddingBottom: '12px', fontSize: 'var(--os-size-ui)' },
})

type LibraryResultsProps = { items: CardItem[], kind?: Kind, query: Query, to: ToKind, onClear: () => void }

/** What the query leaves of the library. The first page shows a few of each kind. */
export const LibraryResults = memo(function LibraryResults({ items, kind, query, to, onClear }: LibraryResultsProps) {
  const t = useTranslations('library')
  const [look, setLook] = useState<CardItem>()
  const { found, elsewhere, parts, grouped } = useMemo(() => {
    const everywhere = findItems(items, query)
    const found = kind ? everywhere.filter((item) => item.kind === kind) : everywhere
    const grouped = !kind && !query.sort && !query.q.trim()
    const brief = grouped && !query.list && found.length === items.length
    const kinds = grouped ? [...new Set(found.map((item) => item.kind))] : [undefined]
    const parts = kinds.map((part) => {
      const own = part ? found.filter((item) => item.kind === part) : found
      return { part, total: own.length, shown: brief ? overviewOf(part!, own) : own.map((item) => ({ item })) }
    })
    return { found, elsewhere: everywhere.length - found.length, parts, grouped }
  }, [items, kind, query])
  const order = useMemo(() => parts.flatMap(({ shown }) => shown.map(({ item }) => item)), [parts])
  return (
    <div {...stylex.props(styles.results)}>
      <p role="status" {...stylex.props(...(grouped || !found.length ? [shared.hidden] : [shared.muted, styles.count]))}>{t('count', { count: found.length })}</p>
      {!found.length && <NoResults elsewhere={elsewhere} to={to} onClear={onClear} />}
      {found.length > 0 && parts.map(({ part, total, shown }) => (
        <section key={part ?? ''} {...stylex.props(styles.part)}>
          {part && (
            <div {...stylex.props(styles.head)}>
              <h2 {...stylex.props(styles.title)}>{t(`kinds.${part}.title`)}</h2>
              <p {...stylex.props(shared.muted, styles.text)}>{t(`kinds.${part}.description`)}</p>
              {shown.length < total && <ButtonLink size="sm" render={<KindLink kind={part} to={to} />} {...stylex.props(styles.all)}>{t('browse.seeAll', { count: total })}<ArrowRight size={14} aria-hidden /></ButtonLink>}
            </div>
          )}
          {query.list ? <ItemRows items={shown.map(({ item }) => item)} onLook={setLook} /> : <ItemCards items={shown} onLook={setLook} />}
        </section>
      ))}
      <QuickLook item={look} items={order} onChange={setLook} />
    </div>
  )
})
