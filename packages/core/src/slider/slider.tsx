'use client'

import { Slider as Base } from '@base-ui/react/slider'
import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type ReactNode, useRef } from 'react'
import { classNames } from '../class-names.ts'
import { color, elevation, motion, size, type } from '../theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const FORCED = '@media (forced-colors: active)'
/** Half a thumb: the track goes that much farther, so that the thumb never hangs over its end. */
const HALF = '9px'

const styles = stylex.create({
  root: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    columnGap: size['--os-space-4'],
    rowGap: size['--os-space-1'],
    width: '100%',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  label: { fontWeight: 500 },
  value: { color: color['--os-muted'] },
  control: {
    '--fat': { default: '4px', ':not([data-disabled]):hover': '8px', '[data-dragging]': '8px' },
    boxSizing: 'border-box',
    gridColumn: '1 / -1',
    display: 'flex',
    alignItems: 'center',
    height: { default: '24px', '@media (pointer: coarse)': size['--os-touch'] },
    paddingInline: HALF,
    cursor: { default: 'pointer', '[data-disabled]': 'not-allowed' },
    touchAction: 'none',
    userSelect: 'none',
  },
  track: {
    position: 'relative',
    flex: 1,
    height: 'var(--fat)',
    transitionProperty: 'height',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
    '::before': {
      content: '""',
      boxSizing: 'border-box',
      position: 'absolute',
      insetBlock: 0,
      insetInline: `calc(-1 * ${HALF})`,
      borderRadius: size['--os-radius-full'],
      backgroundColor: color['--os-mark'],
      borderWidth: { default: 0, [FORCED]: '1px' },
      borderStyle: 'solid',
    },
  },
  filled: {
    '::before': {
      content: '""',
      position: 'absolute',
      insetBlock: 0,
      insetInlineStart: `calc(-1 * ${HALF})`,
      insetInlineEnd: 0,
      borderRadius: size['--os-radius-full'],
      backgroundColor: { default: color['--os-accent'], '[data-disabled]': color['--os-border-strong'], [FORCED]: 'Highlight' },
    },
  },
  thumb: {
    boxSizing: 'border-box',
    width: '18px',
    height: '18px',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-full'],
    backgroundColor: { default: 'white', '[data-disabled]': color['--os-border-strong'] },
    boxShadow: { default: elevation['--os-shadow-overlay'], '[data-disabled]': 'none' },
    outline: { default: null, ':has(:focus-visible)': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':has(:focus-visible)': '2px' },
    // Longer and thinner while it is fast, as a drop.
    scale: { default: 'var(--stretch-x, 1) var(--stretch-y, 1)', [REDUCED]: 'none' },
    transitionProperty: 'scale',
    transitionDuration: motion['--os-duration-base'],
    transitionTimingFunction: motion['--os-ease-out'],
  },
})

export type SliderProps<Value extends number | readonly number[] = number> = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  /** The name of the value, always visible. */
  label: Exclude<ReactNode, null | undefined | boolean>
  /** One number, or the two ends of a range. */
  value?: Value
  /** Default: min. A range needs it, or value. */
  defaultValue?: Value
  /** Called while the person drags. */
  onValueChange?: (value: Value) => void
  min?: number
  max?: number
  step?: number
  /** How the number is written, such as with its unit. */
  format?: (value: number) => string
  /** The names of the two ends of a range, for screen readers. */
  rangeLabels?: [string, string]
  disabled?: boolean
  /** Sends the value with the form. */
  name?: string
}

export function Slider<Value extends number | readonly number[] = number>({ label, value, defaultValue, onValueChange, min = 0, max = 100, step, format = String, rangeLabels = ['Minimum', 'Maximum'], disabled, name, className, ...props }: SliderProps<Value>) {
  const control = useRef<HTMLDivElement>(null)
  const last = useRef<readonly number[]>(undefined)
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined)
  const given = value ?? defaultValue
  const ends = Array.isArray(given) ? rangeLabels : undefined

  const change = (next: number | readonly number[]) => {
    const now = [next].flat() as number[]
    const before = last.current ?? ([given ?? min].flat() as number[])
    last.current = now
    const moved = Math.max(...now.map((number, index) => Math.abs(number - before[index]))) / (max - min)
    const stretch = Math.min(0.4, moved * 7)
    control.current?.style.setProperty('--stretch-x', String(1 + stretch))
    control.current?.style.setProperty('--stretch-y', String(1 - stretch * 0.45))
    clearTimeout(rest.current)
    rest.current = setTimeout(() => {
      control.current?.style.removeProperty('--stretch-x')
      control.current?.style.removeProperty('--stretch-y')
    }, 70)
    onValueChange?.(next as Value)
  }

  return (
    <Base.Root<number | readonly number[]>
      {...props}
      value={value}
      defaultValue={defaultValue ?? (value === undefined ? min : undefined)}
      onValueChange={change}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      name={name}
      className={classNames(stylex.props(styles.root).className, className)}
    >
      <Base.Label {...stylex.props(styles.label)}>{label}</Base.Label>
      <Base.Value {...stylex.props(styles.value)}>{(_, values) => values.map(format).join(' – ')}</Base.Value>
      <Base.Control ref={control} {...stylex.props(styles.control)}>
        <Base.Track {...stylex.props(styles.track)}>
          <Base.Indicator {...stylex.props(styles.filled)} />
          {(ends ?? [undefined]).map((end, index) => (
            <Base.Thumb key={index} index={index} aria-label={end} getAriaValueText={(_, number) => format(number)} {...stylex.props(styles.thumb)} />
          ))}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  )
}
