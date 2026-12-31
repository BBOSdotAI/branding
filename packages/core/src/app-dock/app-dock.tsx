import * as stylex from '@stylexjs/stylex'
import { Fragment, type ComponentProps, type ReactElement, type ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { renderLink } from '../render-link.ts'
import { color, elevation, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  dock: {
    boxSizing: 'border-box',
    display: { default: 'flex', '[hidden]': 'none' },
    gap: size['--os-space-1'],
    width: 'fit-content',
    maxWidth: '100%',
    margin: 0,
    overflowX: 'auto',
    padding: size['--os-space-1'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-card'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  link: {
    boxSizing: 'border-box',
    display: 'grid',
    justifyItems: 'center',
    alignContent: 'center',
    gap: size['--os-space-1'],
    minWidth: '72px',
    minHeight: '56px',
    borderRadius: size['--os-radius-sm'],
    backgroundColor: 'transparent',
    color: { default: color['--os-muted'], ':hover': color['--os-text'] },
    fontSize: type['--os-size-small'],
    textDecorationLine: 'none',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    // Inside: the dock hides what overflows it.
    outlineOffset: { default: null, ':focus-visible': '-2px' },
    transitionProperty: 'background-color, color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  current: {
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-text'],
    // Forced colours drop the background, which is the only mark.
    textDecorationLine: { default: 'none', '@media (forced-colors: active)': 'underline' },
  },
})

export type AppDockProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** Three to five places. An icon is an svg with its own size, 20px as a rule, hidden from screen readers. */
  items: { label: string, href: string, icon: ReactNode, current?: boolean, render?: ReactElement }[]
  /** Replace the English word when the project has its own language. */
  label?: string
}

/** Where the dock sits, such as fixed to the bottom of the screen, is up to the project. */
export function AppDock({ items, label = 'Apps', className, ...props }: AppDockProps) {
  return (
    <nav aria-label={label} {...props} className={classNames(stylex.props(styles.dock).className, className)}>
      {items.map((item) => {
        const to = { href: item.href, 'aria-current': item.current ? 'page' as const : undefined }
        const look = stylex.props(styles.link, item.current && styles.current).className
        const content = <>{item.icon}{item.label}</>
        return (
          <Fragment key={item.href}>
            {item.render ? renderLink(item.render, look, undefined, content, to) : <a {...to} className={look}>{content}</a>}
          </Fragment>
        )
      })}
    </nav>
  )
}
