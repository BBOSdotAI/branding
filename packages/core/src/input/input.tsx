'use client'

import type { ComponentProps } from 'react'
import { controlClassName } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'

export type InputProps = ComponentProps<'input'> & Pick<FieldProps, 'label' | 'hint' | 'error'>

/** className, style and hidden go to the outer element, ref and the rest to the input. */
export function Input({ label, hint, error, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: InputProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => <input {...props} {...control} className={controlClassName(control['aria-invalid'])} />}
    </Field>
  )
}
