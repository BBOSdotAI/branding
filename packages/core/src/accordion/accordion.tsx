'use client'

import { Accordion as Base } from '@base-ui/react/accordion'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const OPEN = '[data-panel-open]'

const styles = stylex.create({
  root: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    width: '100%',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  item: {
    borderBottomWidth: { default: size['--os-stroke'], ':last-child': 0 },
    borderBottomStyle: 'solid',
    borderBottomColor: color['--os-border'],
  },
  heading: { margin: 0, fontSize: 'inherit', fontWeight: 'inherit' },
  trigger: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: size['--os-space-4'],
    width: '100%',
    minHeight: { default: null, '@media (pointer: coarse)': size['--os-touch'] },
    margin: 0,
    paddingBlock: `calc(${size['--os-space-1']} * 3)`,
    paddingInline: 0,
    borderWidth: 0,
    borderRadius: size['--os-radius-sm'],
    backgroundColor: 'transparent',
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    fontWeight: 500,
    lineHeight: 'inherit',
    textAlign: 'start',
    cursor: 'pointer',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    // The arrow turns over through a flat line.
    '--flip': { default: '1', [OPEN]: '-1' },
    '--arrow': { default: color['--os-muted'], ':hover': color['--os-text'], [OPEN]: color['--os-text'], '@media (forced-colors: active)': 'CanvasText' },
  },
  arrow: {
    flex: 'none',
    color: 'var(--arrow)',
    scale: '1 var(--flip)',
    transitionProperty: 'scale, color',
    transitionDuration: { default: `${motion['--os-duration-morph']}, ${motion['--os-duration-fast']}`, [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-morph'],
  },
  panel: {
    height: { default: 'var(--accordion-panel-height)', '[data-starting-style]': 0, '[data-ending-style]': 0 },
    overflow: 'hidden',
    '--shown': { default: '1', '[data-starting-style]': '0', '[data-ending-style]': '0' },
    transitionProperty: 'height',
    transitionDuration: { default: motion['--os-duration-morph'], '[data-ending-style]': motion['--os-duration-base'], [REDUCED]: '0s' },
    transitionTimingFunction: { default: motion['--os-ease-open'], '[data-ending-style]': motion['--os-ease-out'] },
  },
  // The space is inside, or the panel would never close fully.
  content: {
    paddingBottom: size['--os-space-4'],
    paddingInlineEnd: size['--os-space-6'],
    color: color['--os-muted'],
    opacity: 'var(--shown)',
    translate: '0 calc((1 - var(--shown)) * -6px)',
    transitionProperty: 'opacity, translate',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
})

export type AccordionItem = { id: string; title: string; content: ReactNode }

export type AccordionProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  /** One title and its content for each row. Each id is used once. */
  items: AccordionItem[]
  /** Lets more than one be open. */
  multiple?: boolean
  /** The ids of those that are open from the start. */
  defaultOpen?: string[]
  titleAs?: 'h2' | 'h3' | 'h4'
}

export function Accordion({ items, multiple = false, defaultOpen, titleAs: Heading = 'h3', className, ...props }: AccordionProps) {
  return (
    <Base.Root {...props} multiple={multiple} defaultValue={defaultOpen} hiddenUntilFound className={classNames(stylex.props(styles.root).className, className)}>
      {items.map(({ id, title, content }) => (
        <Base.Item key={id} value={id} {...stylex.props(styles.item)}>
          <Base.Header render={<Heading />} {...stylex.props(styles.heading)}>
            <Base.Trigger {...stylex.props(styles.trigger)}>
              {title}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...stylex.props(styles.arrow)}><path d="m6 9 6 6 6-6" /></svg>
            </Base.Trigger>
          </Base.Header>
          <Base.Panel {...stylex.props(styles.panel)}><div {...stylex.props(styles.content)}>{content}</div></Base.Panel>
        </Base.Item>
      ))}
    </Base.Root>
  )
}
