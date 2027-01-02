'use client'

import { Tabs as Base } from '@base-ui/react/tabs'
import * as stylex from '@stylexjs/stylex'
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { color, elevation, motion, size, type } from '../theme/tokens.stylex.ts'

const PAD = '3px'
const FOLLOW = motion['--os-duration-slide']
const LEAD = `calc(${FOLLOW} * ${motion['--os-lead']})`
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
    position: 'relative',
    display: 'flex',
    width: 'fit-content',
    maxWidth: '100%',
    padding: PAD,
    overflowX: 'auto',
    scrollbarWidth: 'none', // it would cover the pill; a tab that is cut off is still pressed, and comes into view
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-surface-raised'],
  },
  tab: {
    boxSizing: 'border-box',
    position: 'relative', // above the thumb
    flex: 'none',
    minHeight: { default: `calc(${size['--os-control']} - 2 * ${PAD})`, '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    paddingBlock: 0,
    paddingInline: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    // Forced colours paint a transparent border, which would mark every tab as selected.
    borderColor: { default: 'transparent', [HIGH_CONTRAST]: 'Canvas', '[aria-selected="true"]': { default: 'transparent', [HIGH_CONTRAST]: 'Highlight' } },
    borderRadius: size['--os-radius-full'],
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
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '-2px' },
    transitionProperty: 'color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  // look="line": for the parts of a page. The thumb is the line under the open tab.
  lineList: {
    gap: size['--os-space-6'],
    width: '100%',
    padding: 0,
    borderBottomWidth: size['--os-stroke'],
    borderBottomStyle: 'solid',
    borderBottomColor: color['--os-border'],
    borderRadius: 0,
    backgroundColor: 'transparent',
  },
  lineTab: { paddingInline: 0, borderRadius: size['--os-radius-sm'] },
  lineThumb: { top: 'auto', bottom: 0, height: '2px', backgroundColor: color['--os-accent'], boxShadow: 'none' },
  lineUnmeasured: { boxShadow: { default: 'none', '[aria-selected="true"]': `inset 0 -2px 0 ${color['--os-accent']}` } },
  // Until the script has measured the open tab for the thumb.
  unmeasured: { backgroundColor: { default: 'transparent', '[aria-selected="true"]': color['--os-selected'] } },
  thumb: {
    boxSizing: 'border-box',
    position: 'absolute',
    top: PAD,
    bottom: PAD,
    // Two edges: the one in front is quick, the one behind is slow, so the thumb stretches and closes up.
    left: 'var(--active-tab-left)',
    right: 'calc(100% - var(--active-tab-left) - var(--active-tab-width))',
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-selected'],
    boxShadow: elevation['--os-shadow-card'],
    transitionProperty: 'left, right',
    transitionDuration: {
      default: `${LEAD}, ${FOLLOW}`,
      '[data-activation-direction="right"]': { default: `${FOLLOW}, ${LEAD}`, '@media (prefers-reduced-motion: reduce)': '0s' },
      '@media (prefers-reduced-motion: reduce)': '0s',
    },
    transitionTimingFunction: motion['--os-ease-morph'],
  },
  panel: {
    boxSizing: 'border-box',
    paddingBlockStart: size['--os-space-4'],
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
})

export type TabsProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  /** One tab and its panel each. */
  tabs: { value: string; label: ReactNode; content: ReactNode }[]
  /** Names the list of tabs for screen readers. */
  label: string
  /** A group of pills switches a view, a line divides a page into parts. */
  look?: 'pill' | 'line'
  value?: string
  /** Default: the first tab. */
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export function Tabs({ tabs, label, look = 'pill', value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  const [measured, setMeasured] = useState(false)
  useEffect(() => setMeasured(true), [])
  const line = look === 'line'
  const tabLook = stylex.props(styles.tab, line && styles.lineTab, !measured && (line ? styles.lineUnmeasured : styles.unmeasured))
  return (
    <Base.Root
      {...props}
      className={classNames(stylex.props(styles.root).className, className)}
      value={value}
      defaultValue={defaultValue ?? tabs[0]?.value}
      onValueChange={(next) => onValueChange?.(next as string)}
    >
      <Base.List activateOnFocus aria-label={label} {...stylex.props(styles.list, line && styles.lineList)}>
        <Base.Indicator {...stylex.props(styles.thumb, line && styles.lineThumb)} />
        {tabs.map((tab) => <Base.Tab key={tab.value} value={tab.value} {...tabLook}>{tab.label}</Base.Tab>)}
      </Base.List>
      {tabs.map((tab) => <Base.Panel key={tab.value} value={tab.value} {...stylex.props(styles.panel)}>{tab.content}</Base.Panel>)}
    </Base.Root>
  )
}
