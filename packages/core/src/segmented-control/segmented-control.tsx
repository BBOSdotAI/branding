'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type ReactNode, useId, useState } from 'react'
import { classNames } from '../class-names.ts'
import { color, elevation, motion, size, type } from '../theme/tokens.stylex.ts'
import { thumbStyles } from '../thumb-styles.ts'
import { useThumb } from '../use-thumb.ts'

const PAD = '3px'
const COARSE = '@media (pointer: coarse)'
const FORCED = '@media (forced-colors: active)'
const TOUCH = `max(${size['--os-control']}, ${size['--os-touch']})`

const styles = stylex.create({
  row: {
    boxSizing: 'border-box',
    position: 'relative',
    display: { default: 'flex', '[hidden]': 'none' },
    width: 'fit-content',
    maxWidth: '100%',
    margin: 0,
    padding: PAD,
    overflowX: 'auto',
    scrollbarWidth: 'none',
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  thumb: { top: PAD, bottom: PAD, borderRadius: size['--os-radius-full'], backgroundColor: color['--os-selected'], boxShadow: elevation['--os-shadow-card'] },
  option: {
    boxSizing: 'border-box',
    position: 'relative', // above the thumb
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    flex: 'none',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    // Forced colours paint a transparent border, which would mark every option as chosen.
    borderColor: { default: 'transparent', [FORCED]: 'Canvas', ':has(:checked)': { default: 'transparent', [FORCED]: 'Highlight' } },
    borderRadius: size['--os-radius-full'],
    // Until the script has measured the chosen one for the thumb.
    backgroundColor: { default: 'transparent', ':has(:checked)': `var(--thumb-item, ${color['--os-selected']})` },
    color: { default: color['--os-muted'], ':hover': color['--os-text'], ':has(:checked)': color['--os-text'], ':has(:disabled)': color['--os-border-strong'] },
    fontWeight: 500,
    whiteSpace: 'nowrap',
    cursor: { default: 'pointer', ':has(:disabled)': 'not-allowed' },
    outline: { default: null, ':has(:focus-visible)': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':has(:focus-visible)': '-2px' },
    transitionProperty: 'color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  input: { position: 'absolute', inset: 0, width: '100%', height: '100%', margin: 0, appearance: 'none', outline: 'none', cursor: 'inherit' },
  hiddenLabel: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
})

const sizes = stylex.create({
  sm: { minHeight: { default: `calc(${size['--os-control']} - ${size['--os-control-step']} - 2 * ${PAD})`, [COARSE]: TOUCH }, paddingInline: '10px', fontSize: type['--os-size-small'] },
  md: { minHeight: { default: `calc(${size['--os-control']} - 2 * ${PAD})`, [COARSE]: TOUCH }, paddingInline: '14px', fontSize: `calc(${type['--os-size-ui']} - 1px)` },
  lg: { minHeight: { default: `calc(${size['--os-control']} + ${size['--os-control-step']} - 2 * ${PAD})`, [COARSE]: TOUCH }, paddingInline: '18px', fontSize: type['--os-size-ui'] },
})

/** icon: an svg with its own size, 14px as a rule. */
export type SegmentOption = { value: string; label: string; icon?: ReactNode; disabled?: boolean }

export type SegmentedControlProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange' | 'ref'> & {
  /** Names the group for screen readers. */
  label: string
  /** Two to five choices, side by side. */
  options: SegmentOption[]
  value?: string
  /** Default: the first option. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** 28, 36 or 44px high. */
  size?: 'sm' | 'md' | 'lg'
  /** Shows only the icons. The labels stay for screen readers. */
  iconOnly?: boolean
  /** Sends the value with the form. */
  name?: string
}

export function SegmentedControl({ label, options, value, defaultValue, onValueChange, size: height = 'md', iconOnly = false, name, className, ...props }: SegmentedControlProps) {
  const ownName = useId()
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value)
  const chosen = value ?? own
  const row = useThumb(`${chosen} ${height} ${iconOnly}`)
  return (
    <div {...props} ref={row} role="radiogroup" aria-label={label} className={classNames(stylex.props(styles.row).className, className)}>
      <span aria-hidden="true" {...stylex.props(thumbStyles.thumb, styles.thumb)} />
      {options.map((option) => (
        <label key={option.value} data-chosen={option.value === chosen ? '' : undefined} title={iconOnly ? option.label : undefined} {...stylex.props(styles.option, sizes[height])}>
          <input
            type="radio"
            name={name ?? ownName}
            value={option.value}
            checked={option.value === chosen}
            disabled={option.disabled}
            onChange={() => {
              setOwn(option.value)
              onValueChange?.(option.value)
            }}
            {...stylex.props(styles.input)}
          />
          {option.icon}
          <span {...stylex.props(iconOnly && styles.hiddenLabel)}>{option.label}</span>
        </label>
      ))}
    </div>
  )
}
