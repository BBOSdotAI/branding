// What Checkbox, Radio and Switch share: the label around a native input.
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from './class-names.ts'
import type { FieldProps } from './field/field.tsx'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'

const styles = stylex.create({
  label: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-2'],
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
    lineHeight: 1.5,
    cursor: { default: 'pointer', ':has(:disabled)': 'not-allowed' },
  },
  input: {
    boxSizing: 'border-box',
    flex: 'none', // or a long text squeezes the box
    width: '16px',
    height: '16px',
    margin: 0,
    accentColor: color['--os-text'],
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  switch: {
    appearance: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    width: '36px',
    height: '20px',
    padding: '3px',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    // Not :checked alone: in StyleX it beats :disabled.
    borderColor: { default: color['--os-border-strong'], ':not(:disabled):checked': color['--os-text'], ':disabled': color['--os-border'] },
    borderRadius: '10px',
    backgroundColor: { default: color['--os-bg'], ':not(:disabled):checked': color['--os-text'], ':disabled': color['--os-surface-raised'] },
    '::before': {
      content: '""',
      boxSizing: 'border-box',
      flex: 'none',
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      // Forced colours drop the fill of the track, so the thumb and its place show the state.
      backgroundColor: { default: color['--os-text'], ':not(:disabled):checked': color['--os-bg'], ':disabled': color['--os-border-strong'], [forced]: 'CanvasText' },
      transform: { default: 'none', ':checked': `translateX(calc(18px - 2 * ${size['--os-stroke']}))` },
      transitionProperty: 'transform',
      transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
      transitionTimingFunction: motion['--os-ease'],
    },
  },
})

export type ChoiceProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & Pick<FieldProps, 'label'>

export function Choice({ type: kind, label, className, style, hidden, ...props }: ChoiceProps & { type: 'checkbox' | 'radio' | 'switch' }) {
  return (
    <label className={classNames(stylex.props(styles.label).className, className)} style={style} hidden={hidden}>
      <input
        {...props}
        type={kind === 'switch' ? 'checkbox' : kind}
        role={kind === 'switch' ? 'switch' : props.role}
        className={stylex.props(styles.input, kind === 'switch' && styles.switch).className}
      />
      {/* One flex item, so that markup in the label keeps its spaces. */}
      <span>{label}</span>
    </label>
  )
}
