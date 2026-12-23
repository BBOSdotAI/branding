'use client'

// Not for the state, it has none: useId in a Server Component starts again on a client navigation, and ids then repeat.
import * as stylex from '@stylexjs/stylex'
import { Children, type ComponentProps, type CSSProperties, type ReactNode, useId } from 'react'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  field: {
    boxSizing: 'border-box',
    display: 'grid',
    gap: size['--os-space-1'],
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  label: { boxSizing: 'border-box', fontSize: type['--os-size-ui'], fontWeight: 500 },
  message: { boxSizing: 'border-box', margin: 0, color: color['--os-muted'], fontSize: type['--os-size-ui'] },
  error: { color: color['--os-priority-p0'] },
  hidden: { display: 'none' }, // "display: grid" would beat the hidden attribute
})

/** false, [] and '' render nothing, so they are no message. */
const shown = (message: ReactNode) => Children.toArray(message).some((child) => child !== '')

/** What the control needs to be named and described. Spread it on the control. */
export type FieldControl = {
  id: string
  'aria-describedby': string | undefined
  'aria-invalid': ComponentProps<'input'>['aria-invalid']
}

export type FieldProps = Pick<ComponentProps<'div'>, 'hidden'> & {
  /** Always visible: a placeholder is not a label. */
  label: Exclude<ReactNode, null | undefined | boolean>
  hint?: ReactNode
  error?: ReactNode
  /** Of the control. Made up when left out. */
  id?: string
  /** Kept, after the error and the hint. */
  'aria-describedby'?: string
  /** Kept when there is no error. */
  'aria-invalid'?: ComponentProps<'input'>['aria-invalid']
  className?: string
  style?: CSSProperties
  children: (control: FieldControl) => ReactNode
}

export function Field({ label, hint, error, id, className, style, hidden, children, ...aria }: FieldProps) {
  const ownId = useId()
  const controlId = id ?? ownId
  const errorId = shown(error) ? `${controlId}-error` : undefined
  const hintId = shown(hint) ? `${controlId}-hint` : undefined
  return (
    <div className={classNames(stylex.props(styles.field, hidden && styles.hidden).className, className)} style={style} hidden={hidden}>
      <label className={stylex.props(styles.label).className} htmlFor={controlId}>{label}</label>
      {children({
        id: controlId,
        'aria-describedby': [errorId, hintId, aria['aria-describedby']].filter(Boolean).join(' ') || undefined,
        'aria-invalid': errorId ? true : aria['aria-invalid'],
      })}
      {errorId && <div className={stylex.props(styles.message, styles.error).className} id={errorId}>{error}</div>}
      {hintId && <div className={stylex.props(styles.message).className} id={hintId}>{hint}</div>}
    </div>
  )
}
