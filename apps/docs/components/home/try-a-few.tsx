import { ButtonLink, Toaster } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { ComponentType } from 'react'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { findItem, ITEMS, itemPath, LIBRARY } from '@/lib/resources'
import { media } from '../../lib/breakpoints.stylex.ts'
import { ActionsTile } from './tiles/actions-tile.tsx'
import { BoardTile } from './tiles/board-tile.tsx'
import { ChartTile } from './tiles/chart-tile.tsx'
import { FormTile } from './tiles/form-tile.tsx'
import { MenuTile } from './tiles/menu-tile.tsx'
import { SwitchTile } from './tiles/switch-tile.tsx'
import { TasksTile } from './tiles/tasks-tile.tsx'
import { TilesMotion } from './tiles-motion.tsx'

const TILES: { Tile: ComponentType, items: string[], width?: 'seven' | 'five' | 'eight' }[] = [
  { Tile: ChartTile, items: ['primitive/line-chart'], width: 'seven' },
  { Tile: TasksTile, items: ['primitive/checkbox', 'component/task-progress'], width: 'five' },
  { Tile: ActionsTile, items: ['primitive/button', 'component/badge', 'primitive/dialog'] },
  { Tile: FormTile, items: ['primitive/input', 'primitive/toaster'] },
  { Tile: SwitchTile, items: ['primitive/switch'] },
  { Tile: BoardTile, items: ['component/kanban-board', 'component/task-card'], width: 'eight' },
  { Tile: MenuTile, items: ['primitive/menu'] },
]

const REDUCED = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  section: { marginTop: 'clamp(88px, 11vw, 144px)' },
  head: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', columnGap: 'var(--os-space-8)', rowGap: 'var(--os-space-4)', marginBottom: 'var(--os-space-6)' },
  title: { fontSize: { default: 'var(--os-size-h2)', [media.tablet]: 'var(--os-size-h1)' }, letterSpacing: { default: '-0.035em', ':lang(zh)': '-0.01em' } },
  text: { marginTop: 'var(--os-space-2)', color: 'var(--os-muted)' },
  board: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'repeat(12, minmax(0, 1fr))' }, gridAutoFlow: 'dense', gap: '12px' },
  tile: {
    display: 'flex',
    flexDirection: 'column',
    gridColumn: { default: 'auto', [media.tablet]: 'span 6', [media.desktop]: 'span 4' },
    minWidth: 0,
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
    '--arrow': { default: 0, ':hover': 1, ':focus-within': 1 },
  },
  seven: { gridColumn: { default: 'auto', [media.tablet]: 'span 12', [media.desktop]: 'span 7' } },
  five: { gridColumn: { default: 'auto', [media.tablet]: 'span 12', [media.desktop]: 'span 5' } },
  eight: { gridColumn: { default: 'auto', [media.tablet]: 'span 12', [media.desktop]: 'span 8' } },
  show: {
    display: 'grid',
    flexGrow: 1,
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'center',
    justifyItems: 'center',
    minHeight: { default: '240px', [media.tablet]: '272px' },
    paddingBlock: 'var(--os-space-6)',
    paddingInline: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-6)' },
  },
  names: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 'var(--os-space-4)', paddingInline: '20px', paddingBottom: 'var(--os-space-2)', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)', fontWeight: 500 },
  name: { display: 'flex', alignItems: 'center', minHeight: 'var(--os-control)', color: { default: 'inherit', ':hover': 'var(--os-text)' }, textDecoration: 'none' },
  arrow: {
    opacity: 'var(--arrow)',
    transform: 'translateX(calc((var(--arrow) - 1) * 6px))',
    transitionProperty: 'opacity, transform',
    transitionDuration: { default: 'var(--os-duration-base)', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  sample: { marginTop: 'var(--os-space-4)', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)' },
})

/** Components of the package at work. What is on the tiles is a sample and stays in English. */
export function TryAFew() {
  const t = useTranslations('home')
  const samples = useTranslations('samples')
  return (
    <TilesMotion {...stylex.props(shared.container, styles.section)}>
      <Toaster label={t('toasts')} dismissLabel={t('dismiss')} />
      <div data-head {...stylex.props(styles.head)}>
        <div>
          <h2 {...stylex.props(styles.title)}>{t('try')}</h2>
          <p {...stylex.props(styles.text)}>{t('tryText')}</p>
        </div>
        <ButtonLink render={<Link href={LIBRARY} />}>{t('all', { items: ITEMS.length })}</ButtonLink>
      </div>
      <div lang="en" {...stylex.props(styles.board)}>
        {TILES.map(({ Tile, items, width }) => (
          <div key={items[0]} data-tile {...stylex.props(styles.tile, width && styles[width])}>
            <div data-show {...stylex.props(styles.show)}><Tile /></div>
            <div {...stylex.props(styles.names)}>
              {items.map((id) => findItem(id)!).map((item) => <Link key={item.slug} href={itemPath(item)} {...stylex.props(styles.name)}>{item.doc.name}</Link>)}
              <ArrowRight size={16} aria-hidden {...stylex.props(styles.arrow)} />
            </div>
          </div>
        ))}
      </div>
      <p {...stylex.props(styles.sample)}>{samples('exampleData')}</p>
    </TilesMotion>
  )
}
