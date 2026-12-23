'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { controlClassName } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'

const styles = stylex.create({
  select: { cursor: { default: 'pointer', ':disabled': 'not-allowed' } },
})

export type SelectProps = ComponentProps<'select'> & Pick<FieldProps, 'label' | 'hint' | 'error'>

/** The select of the browser, with option elements as children. className, style and hidden go to the outer element, ref and the rest to the select. */
export function Select({ label, hint, error, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: SelectProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => <select {...props} {...control} className={controlClassName(control['aria-invalid'], styles.select)} />}
    </Field>
  )
}
