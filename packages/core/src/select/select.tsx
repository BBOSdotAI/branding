'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement } from 'react'
import { controlClassName, type ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { color } from '../theme/tokens.stylex.ts'
import { SelectList, type SelectListProps } from './select-list.tsx'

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

/**
 * With options: a button and a list that we draw; ref goes to the button. With option elements as children: the select of the browser; ref and the rest
 * go to it. In both, className, style and hidden go to the outer element.
 */
export function Select(props: SelectListProps): ReactElement
// The last one, so that ComponentProps<typeof Select> stays what it was.
export function Select(props: SelectProps): ReactElement
export function Select(props: SelectListProps | SelectProps) {
  return 'options' in props ? <SelectList {...props} /> : <NativeSelect {...props} />
}

function NativeSelect({ label, hint, error, size, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: SelectProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => <select data-os-select="" {...props} {...control} size={typeof size === 'number' ? size : undefined} className={controlClassName(control['aria-invalid'], styles.select, typeof size === 'string' ? size : undefined)} />}
    </Field>
  )
}
