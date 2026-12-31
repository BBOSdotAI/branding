import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { renderLink } from '../render-link.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  list: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    margin: 0,
    padding: 0,
    listStyleType: 'none',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  item: { boxSizing: 'border-box', borderBottomWidth: { default: size['--os-stroke'], ':last-child': 0 }, borderBottomStyle: 'solid', borderBottomColor: color['--os-border'] },
  link: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-4'],
    minHeight: size['--os-touch'],
    paddingInline: size['--os-space-2'],
    borderRadius: size['--os-radius-sm'],
    backgroundColor: { default: 'transparent', ':hover': `color-mix(in srgb, ${color['--os-text']} 6%, transparent)` },
    color: 'inherit',
    fontSize: type['--os-size-ui'],
    textDecorationLine: 'none',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'background-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  current: {
    backgroundColor: color['--os-surface-raised'],
    // Forced colours drop the background, which is the only mark.
    textDecorationLine: { default: 'none', '@media (forced-colors: active)': 'underline' },
  },
  lead: { boxSizing: 'border-box', color: color['--os-muted'], fontFamily: type['--os-font-mono'], fontSize: type['--os-size-small'] },
  title: { boxSizing: 'border-box', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  // With a second line the row grows, and nothing is cut.
  full: { paddingBlock: size['--os-space-2'], overflowWrap: 'anywhere', whiteSpace: 'normal' },
  note: { boxSizing: 'border-box', display: 'block', color: color['--os-muted'] },
})

export type DenseListProps = Omit<ComponentProps<'ul'>, 'children'> & {
  /**
   * One link per row; each href is used once. lead is an id or a code, note a second line, badge what stands at the end.
   * current marks the row that is open beside the list; render takes the link of a router.
   */
  items: { href: string, title: string, lead?: string, note?: string, badge?: ReactNode, current?: boolean, render?: ReactElement }[]
}

export function DenseList({ items, className, ...props }: DenseListProps) {
  return (
    // role="list": Safari drops the list of a ul without bullets.
    <ul role="list" {...props} className={classNames(stylex.props(styles.list).className, className)}>
      {items.map((item) => {
        const to = { href: item.href, 'aria-current': item.current ? 'true' as const : undefined }
        const look = stylex.props(styles.link, item.current && styles.current).className
        const content = (
          <>
            {item.lead && <span {...stylex.props(styles.lead)}>{item.lead}</span>}
            <span {...stylex.props(styles.title, !!item.note && styles.full)}>
              {item.title}
              {item.note && <> <span {...stylex.props(styles.note)}>{item.note}</span></>}
            </span>
            {hasContent(item.badge) && item.badge}
          </>
        )
        return (
          <li key={item.href} {...stylex.props(styles.item)}>
            {item.render ? renderLink(item.render, look, undefined, content, to) : <a {...to} className={look}>{content}</a>}
          </li>
        )
      })}
    </ul>
  )
}
