import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement } from 'react'
import { classNames } from '../class-names.ts'
import { renderLink } from '../render-link.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  nav: { display: { default: 'block', '[hidden]': 'none' }, color: color['--os-muted'], fontFamily: type['--os-font-sans'], fontSize: type['--os-size-ui'], fontVariantNumeric: 'tabular-nums', lineHeight: 1.5 },
  list: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', margin: 0, padding: 0, listStyle: 'none' },
  item: { display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 },
  link: {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: { default: null, '@media (pointer: coarse)': size['--os-touch'] },
    borderRadius: '4px',
    color: { default: color['--os-muted'], ':hover': color['--os-text'] },
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  here: { color: color['--os-text'], fontWeight: 500 },
  arrow: { flex: 'none', opacity: 0.7 },
})

/** render: the link of a router, such as <Link href="/projects" />. Without a link it is only a word, such as "…". */
export type BreadcrumbItem = { label: string; href?: string; render?: ReactElement }

export type BreadcrumbProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** From the top level down to this page. The last one is this page. */
  items: BreadcrumbItem[]
  /** Names the navigation for screen readers. */
  label?: string
}

export function Breadcrumb({ items, label = 'Breadcrumb', className, ...props }: BreadcrumbProps) {
  return (
    <nav {...props} aria-label={label} className={classNames(stylex.props(styles.nav).className, className)}>
      <ol role="list" {...stylex.props(styles.list)}>
        {items.map(({ label, href, render }, index) => {
          const here = index === items.length - 1
          const look = stylex.props(styles.link, here && styles.here).className
          const to = { href, 'aria-current': here ? 'page' as const : undefined }
          return (
            <li key={index} {...stylex.props(styles.item)}>
              {index > 0 && (
                <svg {...stylex.props(styles.arrow)} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              )}
              {render ? renderLink(render, look, undefined, label, to) : href !== undefined ? <a {...to} className={look}>{label}</a> : <span aria-current={to['aria-current']} {...stylex.props(here && styles.here)}>{label}</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
