import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  box: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    overflowWrap: 'anywhere',
    justifyItems: 'center',
    gap: size['--os-space-2'],
    margin: 0,
    paddingBlock: size['--os-space-12'],
    paddingInline: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'dashed',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-tile'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    textAlign: 'center',
  },
  icon: { display: 'flex', color: color['--os-muted'] },
  heading: { boxSizing: 'border-box', margin: 0, fontFamily: type['--os-font-sans'], fontSize: type['--os-size-body'], fontWeight: 500 },
  text: { boxSizing: 'border-box', maxWidth: '44ch', margin: 0, color: color['--os-muted'], fontSize: type['--os-size-ui'] },
  action: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: size['--os-space-2'], marginTop: size['--os-space-2'] },
})

export type EmptyStateProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: Exclude<ReactNode, null | undefined | boolean>
  /** The level of the heading. The look stays the same. */
  titleAs?: 'h2' | 'h3'
  /** An svg with its own size, 24px as a rule. */
  icon?: ReactNode
  /** What the person can do next. */
  action?: ReactNode
}

/** Also for an error: pass role="alert". */
export function EmptyState({ title, titleAs: Heading = 'h3', icon, action, className, children, ...props }: EmptyStateProps) {
  return (
    <div {...props} className={classNames(stylex.props(styles.box).className, className)}>
      {hasContent(icon) && <div {...stylex.props(styles.icon)}>{icon}</div>}
      <Heading {...stylex.props(styles.heading)}>{title}</Heading>
      {hasContent(children) && <div {...stylex.props(styles.text)}>{children}</div>}
      {hasContent(action) && <div {...stylex.props(styles.action)}>{action}</div>}
    </div>
  )
}
