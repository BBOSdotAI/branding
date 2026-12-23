import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import type { FieldProps } from '../field/field.tsx'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  fieldset: {
    boxSizing: 'border-box',
    display: { default: 'flex', '[hidden]': 'none' },
    flexWrap: 'wrap',
    rowGap: 0,
    columnGap: size['--os-space-4'],
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: 'none',
    borderColor: 'currentColor',
    color: color['--os-text'],
    cursor: { default: null, ':disabled': 'not-allowed' },
    fontFamily: type['--os-font-sans'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  legend: { boxSizing: 'border-box', padding: 0, fontSize: type['--os-size-ui'], fontWeight: 500 },
})

export type FieldsetProps = ComponentProps<'fieldset'> & {
  /** The name of the group, always visible. */
  legend: FieldProps['label']
}

/** A named group of checkboxes or radios, in a row that wraps. */
export function Fieldset({ legend, className, children, ...props }: FieldsetProps) {
  return (
    <fieldset {...props} className={classNames(stylex.props(styles.fieldset).className, className)}>
      <legend className={stylex.props(styles.legend).className}>{legend}</legend>
      {children}
    </fieldset>
  )
}
