import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { renderLink } from '../render-link.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  list: {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  row: { boxSizing: 'border-box', borderBottomWidth: { default: size['--os-stroke'], ':last-child': 0 }, borderBottomStyle: 'solid', borderBottomColor: color['--os-border'] },
  link: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-4'],
    minHeight: size['--os-touch'],
    paddingBlock: size['--os-space-2'],
    paddingInline: size['--os-space-2'],
    borderRadius: size['--os-radius-sm'],
    color: 'inherit',
    fontSize: type['--os-size-ui'],
    textDecoration: 'none',
    backgroundColor: { default: 'transparent', ':hover': `color-mix(in srgb, ${color['--os-text']} 6%, transparent)` },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'background-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  file: { boxSizing: 'border-box', flex: 1, minWidth: 0, overflowWrap: 'anywhere' },
  by: { boxSizing: 'border-box', display: 'block', color: color['--os-muted'], fontSize: type['--os-size-small'] },
  open: { boxSizing: 'border-box', color: color['--os-muted'] },
})

export type ArtifactRowProps = Omit<ComponentProps<'a'>, 'children' | 'href'> & {
  name: string
  /** The agent or person who made this version. */
  author: string
  version: string | number
  href: string
  /** The link of a router, such as <Link href="/artifacts/9" />. */
  render?: ReactElement
  /** An svg with its own size, 16px as a rule. */
  icon?: ReactNode
  /** Replace the English words when the project has its own language. */
  versionLabel?: string
  openLabel?: string
}

/** The whole row is one link. className, style and hidden go to the row, ref and the rest to the link. */
export function ArtifactRow({ name, author, version, render, icon, versionLabel = 'Version', openLabel = 'Open', className, style, hidden, ...props }: ArtifactRowProps) {
  const look = stylex.props(styles.link).className
  const content = (
    <>
      {icon}
      <span {...stylex.props(styles.file)}>{name} <small {...stylex.props(styles.by)}>{`${author} · ${versionLabel} ${version}`}</small></span>
      <span {...stylex.props(styles.open)}>{openLabel}</span>
    </>
  )
  return (
    <li className={classNames(stylex.props(styles.row).className, className)} style={style} hidden={hidden}>
      {render ? renderLink(render, look, undefined, content, props) : <a {...props} className={look}>{content}</a>}
    </li>
  )
}

/** The list the rows are in. role="list" keeps it a list in Safari once the bullets are off. */
export function ArtifactList({ className, ...props }: ComponentProps<'ul'>) {
  return <ul role="list" {...props} className={classNames(stylex.props(styles.list).className, className)} />
}
