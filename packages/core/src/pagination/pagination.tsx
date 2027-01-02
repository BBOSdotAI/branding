'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'
import { thumbStyles } from '../thumb-styles.ts'
import { useThumb } from '../use-thumb.ts'
import { pageNumbers } from './page-numbers.ts'

const SIDE = { default: '32px', '@media (pointer: coarse)': size['--os-touch'] }

const styles = stylex.create({
  nav: { display: { default: 'block', '[hidden]': 'none' }, maxWidth: '100%', color: color['--os-text'], fontFamily: type['--os-font-sans'], fontSize: type['--os-size-ui'], fontVariantNumeric: 'tabular-nums', lineHeight: 1.5 },
  row: { position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2px' },
  thumb: { top: 'auto', height: SIDE, borderRadius: size['--os-radius-sm'], backgroundColor: color['--os-surface-raised'] },
  button: {
    boxSizing: 'border-box',
    position: 'relative', // above the thumb
    display: 'grid',
    placeItems: 'center',
    minWidth: SIDE,
    height: SIDE,
    margin: 0,
    paddingBlock: 0,
    paddingInline: '6px',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: { default: 'transparent', '[aria-current]': { default: 'transparent', '@media (forced-colors: active)': 'Highlight' } },
    borderRadius: size['--os-radius-sm'],
    backgroundColor: {
      default: 'transparent',
      ':not(:disabled, [aria-current]):hover': color['--os-surface-raised'],
      '[aria-current]': `var(--thumb-item, ${color['--os-surface-raised']})`,
    },
    color: { default: color['--os-muted'], ':not(:disabled):hover': color['--os-text'], '[aria-current]': color['--os-text'], ':disabled': color['--os-border-strong'] },
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    fontWeight: 500,
    lineHeight: 1,
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'color, background-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  gap: { display: 'grid', placeItems: 'center', minWidth: SIDE, height: SIDE, color: color['--os-muted'] },
})

const Arrow = ({ path }: { path: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
)

export type PaginationProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** The page that is shown, from 1. */
  page: number
  /** How many pages there are. */
  count: number
  onPageChange: (page: number) => void
  /** Names the navigation for screen readers. Replace the English words when the project has its own language. */
  label?: string
  /** Before each number, for screen readers: "Page 3". */
  pageLabel?: string
  previousLabel?: string
  nextLabel?: string
}

export function Pagination({ page, count, onPageChange, label = 'Pagination', pageLabel = 'Page', previousLabel = 'Previous page', nextLabel = 'Next page', className, ...props }: PaginationProps) {
  const row = useThumb(`${page} ${count}`)
  const button = stylex.props(styles.button)
  return (
    <nav {...props} aria-label={label} className={classNames(stylex.props(styles.nav).className, className)}>
      <div ref={row} {...stylex.props(styles.row)}>
        <span aria-hidden="true" {...stylex.props(thumbStyles.thumb, styles.thumb)} />
        <button type="button" aria-label={previousLabel} disabled={page <= 1} onClick={() => onPageChange(page - 1)} {...button}><Arrow path="m15 18-6-6 6-6" /></button>
        {pageNumbers(page, count).map((number, place) => number === null
          ? <span key={`gap ${place}`} aria-hidden="true" {...stylex.props(styles.gap)}>…</span>
          : (
            <button
              key={number}
              type="button"
              aria-label={`${pageLabel} ${number}`}
              aria-current={number === page ? 'page' : undefined}
              data-chosen={number === page ? '' : undefined}
              onClick={() => onPageChange(number)}
              {...button}
            >
              {number}
            </button>
          ))}
        <button type="button" aria-label={nextLabel} disabled={page >= count} onClick={() => onPageChange(page + 1)} {...button}><Arrow path="m9 18 6-6-6-6" /></button>
      </div>
    </nav>
  )
}
