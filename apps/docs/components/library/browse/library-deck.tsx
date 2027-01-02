import { SegmentedControl, Select } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { LayoutGrid, List } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { type ReactNode, useState } from 'react'
import { shared } from '@/components/shared-styles'
import { type Query, SORTS, STATUSES } from '@/lib/library-query'
import type { LibraryQuery } from '@/lib/use-library-query'
import { media } from '../../../lib/breakpoints.stylex.ts'

// The height of the header of the site, with its line.
const UNDER_HEADER = '65px'
const SORT_NAMES = { name: 'byName', new: 'byNew' } as const

const styles = stylex.create({
  // On a narrow screen only the kinds stay in view: two rows would take a third of a phone.
  deck: {
    display: { default: 'contents', [media.desktop]: 'flex' },
    position: 'sticky',
    top: UNDER_HEADER,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 'var(--os-space-4)',
    paddingBlock: '12px',
    backgroundColor: 'var(--os-bg)',
  },
  kinds: {
    position: { default: 'sticky', [media.desktop]: 'static' },
    top: UNDER_HEADER,
    zIndex: 2,
    minWidth: 0,
    paddingBlock: { default: 'var(--os-space-2)', [media.desktop]: 0 },
    backgroundColor: 'var(--os-bg)',
  },
  tools: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: { default: 0, [media.tablet]: 'var(--os-space-1)' },
    flex: 'none',
    marginInlineStart: { default: '-10px', [media.desktop]: 0 }, // the text of the first select stands on the edge
  },
  // Quiet until it is used.
  select: { '--os-field': 'transparent', gap: 0, width: 'auto' },
  view: { marginInlineStart: { default: 'auto', [media.desktop]: 'var(--os-space-1)' } },
})

type LibraryDeckProps = { kinds: ReactNode, query: Query, text: string, choose: LibraryQuery['choose'] }

/** The bar that stays in view over the cards: where you are, and how the list is shown. */
export function LibraryDeck({ kinds, query, text, choose }: LibraryDeckProps) {
  const t = useTranslations('library')
  // A control shows a choice at once. The query follows when the address has changed.
  const [last, setLast] = useState(query)
  const [shown, setShown] = useState(query)
  if (query !== last) {
    setLast(query)
    setShown(query)
  }
  const pick = (change: Partial<Query>) => {
    setShown({ ...shown, ...change })
    choose(change)
  }
  return (
    <div id="library-deck" data-bar="" {...stylex.props(styles.deck)}>
      <div data-bar="" {...stylex.props(styles.kinds)}>{kinds}</div>
      <div {...stylex.props(styles.tools)}>
        <Select size="sm" label={<span {...stylex.props(shared.hidden)}>{t('browse.status')}</span>} value={shown.status ?? ''} onChange={(event) => pick({ status: STATUSES.find((status) => status === event.target.value) })} {...stylex.props(styles.select)}>
          <option value="">{t('browse.anyStatus')}</option>
          {STATUSES.map((status) => <option key={status} value={status}>{t(`status.${status}`)}</option>)}
        </Select>
        <Select size="sm" label={<span {...stylex.props(shared.hidden)}>{t('browse.sort')}</span>} value={shown.sort ?? ''} onChange={(event) => pick({ sort: SORTS.find((sort) => sort === event.target.value) })} {...stylex.props(styles.select)}>
          <option value="">{t(text.trim() ? 'browse.byMatch' : 'browse.byKind')}</option>
          {SORTS.map((sort) => <option key={sort} value={sort}>{t(`browse.${SORT_NAMES[sort]}`)}</option>)}
        </Select>
        <SegmentedControl
          label={t('browse.view')}
          iconOnly
          value={shown.list ? 'list' : 'grid'}
          onValueChange={(view) => pick({ list: view === 'list' })}
          options={[
            { value: 'grid', label: t('browse.grid'), icon: <LayoutGrid size={16} aria-hidden /> },
            { value: 'list', label: t('browse.list'), icon: <List size={16} aria-hidden /> },
          ]}
          {...stylex.props(styles.view)}
        />
      </div>
    </div>
  )
}
