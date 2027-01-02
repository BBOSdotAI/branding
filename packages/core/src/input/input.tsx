'use client'

import type { ComponentProps, ReactNode } from 'react'
import { ControlBox, innerClassName } from '../control-box.tsx'
import { controlClassName, type ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { hasContent } from '../has-content.ts'

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & Pick<FieldProps, 'label' | 'hint' | 'error'> & {
  /** 28, 36 or 44px high. A number is the size of the browser, in characters. */
  size?: ControlSize | number
  /** An icon or a unit before the text. */
  start?: ReactNode
  /** A unit, a key or a small button after the text. */
  end?: ReactNode
}

/** className, style and hidden go to the outer element, ref and the rest to the input. */
export function Input({ label, hint, error, size, start, end, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: InputProps) {
  const height = typeof size === 'string' ? size : undefined
  const characters = typeof size === 'number' ? size : undefined
  const boxed = hasContent(start) || hasContent(end)
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => boxed ? (
        <ControlBox invalid={control['aria-invalid']} size={height} start={start} end={end}>
          <input {...props} {...control} size={characters} className={innerClassName} />
        </ControlBox>
      ) : <input {...props} {...control} size={characters} className={controlClassName(control['aria-invalid'], undefined, height)} />}
    </Field>
  )
}
