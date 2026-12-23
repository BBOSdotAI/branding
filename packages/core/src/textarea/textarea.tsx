'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { controlClassName } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { size } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  textarea: { minHeight: '96px', paddingBlock: size['--os-space-2'], resize: 'vertical' },
})

export type TextareaProps = ComponentProps<'textarea'> & Pick<FieldProps, 'label' | 'hint' | 'error'>

/** className, style and hidden go to the outer element, ref and the rest to the textarea. */
export function Textarea({ label, hint, error, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: TextareaProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => <textarea {...props} {...control} className={controlClassName(control['aria-invalid'], styles.textarea)} />}
    </Field>
  )
}
