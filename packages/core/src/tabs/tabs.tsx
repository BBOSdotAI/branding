'use client'

import { Tabs as Base } from '@base-ui/react/tabs'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const HIGH_CONTRAST = '@media (forced-colors: active)'

const styles = stylex.create({
  root: {
    boxSizing: 'border-box',
    minWidth: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  list: {
    boxSizing: 'border-box',
    display: 'flex',
    gap: size['--os-space-4'],
    overflowX: 'auto',
    borderBottomWidth: size['--os-stroke'],
    borderBottomStyle: 'solid',
    borderBottomColor: color['--os-border'],
  },
  tab: {
    boxSizing: 'border-box',
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    paddingBlock: 0,
    paddingInline: size['--os-space-1'],
    borderWidth: 0,
    borderStyle: 'none',
    borderColor: 'currentColor',
    borderBottomStyle: 'solid',
    borderBottomWidth: '2px',
    // Forced colours paint a transparent border, which would mark every tab as selected.
    borderBottomColor: {
      default: 'transparent',
      [HIGH_CONTRAST]: 'Canvas',
      '[aria-selected="true"]': { default: color['--os-text'], [HIGH_CONTRAST]: 'Highlight' },
    },
    backgroundColor: 'transparent',
    color: { default: color['--os-muted'], ':hover': color['--os-text'], '[aria-selected="true"]': color['--os-text'] },
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    // Inside: the row scrolls, so it would cut a ring around a tab.
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '-2px' },
    transitionProperty: 'color, border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  panel: {
    boxSizing: 'border-box',
    paddingBlockStart: size['--os-space-4'],
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
})

export type TabsProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  /** One tab and its panel each. */
  tabs: { value: string; label: ReactNode; content: ReactNode }[]
  /** Names the list of tabs for screen readers. */
  label: string
  value?: string
  /** Default: the first tab. */
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export function Tabs({ tabs, label, value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  return (
    <Base.Root
      {...props}
      className={classNames(stylex.props(styles.root).className, className)}
      value={value}
      defaultValue={defaultValue ?? tabs[0]?.value}
      onValueChange={(next) => onValueChange?.(next as string)}
    >
      <Base.List activateOnFocus aria-label={label} {...stylex.props(styles.list)}>
        {tabs.map((tab) => <Base.Tab key={tab.value} value={tab.value} {...stylex.props(styles.tab)}>{tab.label}</Base.Tab>)}
      </Base.List>
      {tabs.map((tab) => <Base.Panel key={tab.value} value={tab.value} {...stylex.props(styles.panel)}>{tab.content}</Base.Panel>)}
    </Base.Root>
  )
}
