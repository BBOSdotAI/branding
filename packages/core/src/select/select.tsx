'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { controlClassName, type ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { color } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  select: {
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    // Where the browser draws the list, it gives it this colour.
    backgroundColor: {
      default: color['--os-field'],
      ':not(:disabled, :focus-visible):hover': color['--os-field-hover'],
      '@supports not (appearance: base-select)': `color-mix(in srgb, ${color['--os-text']} 7%, ${color['--os-surface']})`,
    },
  },
})

export type SelectProps = Omit<ComponentProps<'select'>, 'size'> & Pick<FieldProps, 'label' | 'hint' | 'error'> & {
  /** 28, 36 or 44px high. A number is the size of the browser, in rows. */
  size?: ControlSize | number
}

/** The select of the browser, with option elements as children. className, style and hidden go to the outer element, ref and the rest to the select. */
export function Select({ label, hint, error, size, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: SelectProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => <select data-os-select="" {...props} {...control} size={typeof size === 'number' ? size : undefined} className={controlClassName(control['aria-invalid'], styles.select, typeof size === 'string' ? size : undefined)} />}
    </Field>
  )
}
