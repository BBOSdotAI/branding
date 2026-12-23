// What Checkbox and Radio share: the label around a native input.
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from './class-names.ts'
import type { FieldProps } from './field/field.tsx'
import { color, size, type } from './theme/tokens.stylex.ts'

const styles = stylex.create({
  label: {
    boxSizing: 'border-box',
    display: 'inline-flex',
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
  hidden: { display: 'none' }, // "display: inline-flex" would beat the hidden attribute
})

export type ChoiceProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & Pick<FieldProps, 'label'>

export function Choice({ type: inputType, label, className, style, hidden, ...props }: ChoiceProps & { type: 'checkbox' | 'radio' }) {
  return (
    <label className={classNames(stylex.props(styles.label, hidden && styles.hidden).className, className)} style={style} hidden={hidden}>
      <input {...props} type={inputType} className={stylex.props(styles.input).className} />
      {/* One flex item, so that markup in the label keeps its spaces. */}
      <span>{label}</span>
    </label>
  )
}
