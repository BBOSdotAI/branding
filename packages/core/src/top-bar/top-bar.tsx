import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { renderLink } from '../render-link.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  bar: {
    boxSizing: 'border-box',
    display: { default: 'flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-4'],
    minHeight: '56px',
    margin: 0,
    paddingBlock: 0,
    paddingInline: size['--os-space-4'],
    borderBottomWidth: size['--os-stroke'],
    borderBottomStyle: 'solid',
    borderBottomColor: color['--os-border'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  brand: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flex: 'none',
    alignItems: 'center',
    margin: 0,
    color: 'inherit',
    fontFamily: type['--os-font-sans'],
    fontSize: '20px',
    fontWeight: 600,
    lineHeight: 1,
    textDecoration: 'none',
  },
  brandLink: {
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    borderRadius: size['--os-radius-sm'],
  },
  nav: { boxSizing: 'border-box', minWidth: 0 },
  list: {
    boxSizing: 'border-box',
    display: 'flex',
    gap: size['--os-space-2'],
    minWidth: 0,
    margin: 0,
    padding: 0,
    color: color['--os-muted'],
    fontSize: type['--os-size-ui'],
    listStyleType: 'none',
    whiteSpace: 'nowrap',
  },
  crumb: { boxSizing: 'border-box', display: 'flex', flex: 'none', alignItems: 'center' },
  // A narrow screen has room for the current page only.
  parent: { display: { default: 'flex', '@media (max-width: 640px)': 'none' } },
  last: { flex: '0 1 auto', minWidth: 0 },
  divided: {
    '::before': {
      // The empty text after the slash keeps screen readers from saying it.
      content: stylex.firstThatWorks('"/" / ""', '"/"'),
      marginInlineEnd: size['--os-space-2'],
      color: color['--os-border-strong'],
    },
  },
  link: {
    boxSizing: 'border-box',
    display: 'block',
    overflow: 'hidden',
    color: { default: 'inherit', ':hover': color['--os-text'] },
    lineHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    textDecoration: 'none',
    textOverflow: 'ellipsis',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    borderRadius: size['--os-radius-sm'],
  },
  current: { color: color['--os-text'] },
  side: { boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: size['--os-space-4'], marginInlineStart: 'auto' },
})

export type TopBarProps = ComponentProps<'header'> & {
  /** The name at the start, a link when it has a place to go. */
  brand?: { label: ReactNode, href?: string, render?: ReactElement }
  /** Where this page is, the outermost first. The last one is the current page. */
  crumbs?: { label: string, href: string, render?: ReactElement }[]
  /** Replace the English word when the project has its own language. */
  crumbsLabel?: string
}

/** children go to the far end: one general action, or the state of the page. */
export function TopBar({ brand, crumbs = [], crumbsLabel = 'Breadcrumb', className, children, ...props }: TopBarProps) {
  let mark: ReactNode = null
  if (brand) {
    const { label, href, render } = brand
    const look = stylex.props(styles.brand, (render || href !== undefined) && styles.brandLink).className
    mark = render
      ? renderLink(render, look, undefined, label, { href })
      : href !== undefined ? <a href={href} className={look}>{label}</a> : <span className={look}>{label}</span>
  }
  return (
    <header {...props} className={classNames(stylex.props(styles.bar).className, className)}>
      {mark}
      {crumbs.length > 0 && (
        <nav aria-label={crumbsLabel} {...stylex.props(styles.nav)}>
          <ol role="list" {...stylex.props(styles.list)}>
            {crumbs.map(({ label, href, render }, index) => {
              const last = index === crumbs.length - 1
              const to = { href, 'aria-current': last ? 'page' as const : undefined }
              const look = stylex.props(styles.link, last && styles.current).className
              return (
                <li key={index} {...stylex.props(styles.crumb, index > 0 && styles.divided, last ? styles.last : styles.parent)}>
                  {render ? renderLink(render, look, undefined, label, to) : <a {...to} className={look}>{label}</a>}
                </li>
              )
            })}
          </ol>
        </nav>
      )}
      {hasContent(children) && <div {...stylex.props(styles.side)}>{children}</div>}
    </header>
  )
}
