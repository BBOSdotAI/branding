'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { ControlBox, innerClassName } from '../control-box.tsx'
import { controlClassName, type ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { hasContent } from '../has-content.ts'
import { StatusMark } from '../status-mark.tsx'
import { ClearButton } from './clear-button.tsx'

const styles = stylex.create({
  // ClearButton does this.
  ownClear: { '::-webkit-search-cancel-button': { display: 'none' } },
  mark: { display: 'inline-flex', flex: 'none', fontSize: '14px', lineHeight: 1 },
  said: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
})

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & Pick<FieldProps, 'label' | 'hint' | 'error'> & {
  /** 28, 36 or 44px high. A number is the size of the browser, in characters. */
  size?: ControlSize | number
  /** An icon or a unit before the text. */
  start?: ReactNode
  /** A unit, a key or a small button after the text. */
  end?: ReactNode
  /** What a check of the value says, as a mark at the end; an error wins. Pass it from the first render, as undefined while there is nothing to say. */
  status?: 'checking' | 'valid' | undefined
  /** What a screen reader says for status="checking". */
  checkingLabel?: string
  /** What a screen reader says for status="valid". */
  validLabel?: string
  /** A button that empties the field and gives it the focus. */
  clearable?: boolean
  /** The name of that button. */
  clearLabel?: string
}

/** className, style and hidden go to the outer element, ref and the rest to the input. */
export function Input(all: InputProps) {
  const {
    label, hint, error, size, start, end, status, checkingLabel = 'Checking', validLabel = 'Valid', clearable = false, clearLabel = 'Clear',
    id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props
  } = all
  const height = typeof size === 'string' ? size : undefined
  const characters = typeof size === 'number' ? size : undefined
  // Not the value: an input that goes into the box later is a new one, and loses the focus.
  const checked = 'status' in all
  const boxed = hasContent(start) || hasContent(end) || checked || clearable
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => {
        const wrong = Boolean(control['aria-invalid']) && control['aria-invalid'] !== 'false'
        return boxed ? (
          <ControlBox
            invalid={control['aria-invalid']}
            size={height}
            start={start}
            end={end}
            mark={checked && (
              <span {...stylex.props(styles.mark)}>
                <StatusMark state={wrong ? 'failed' : status === 'checking' ? 'running' : status === 'valid' ? 'done' : 'none'} />
                <span role="status" {...stylex.props(styles.said)}>{!wrong && status && (status === 'checking' ? checkingLabel : validLabel)}</span>
              </span>
            )}
          >
            {/* The box sees by the placeholder whether there is something to clear. */}
            <input {...props} {...control} placeholder={props.placeholder ?? (clearable ? ' ' : undefined)} size={characters} className={classNames(innerClassName, stylex.props(clearable && styles.ownClear).className)} />
            {clearable && <ClearButton label={clearLabel} />}
          </ControlBox>
        ) : <input {...props} {...control} size={characters} className={controlClassName(control['aria-invalid'], undefined, height)} />
      }}
    </Field>
  )
}
