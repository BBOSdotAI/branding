// A field with something before or after its text: the look of the control is on the box around both.
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { controlClassName, type ControlSize } from './control-styles.ts'
import { hasContent } from './has-content.ts'
import { color, size } from './theme/tokens.stylex.ts'

const styles = stylex.create({
  box: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-2'],
    backgroundColor: {
      default: color['--os-field'],
      ':not(:has(input:disabled, input:focus-visible)):hover': color['--os-field-hover'],
      ':has(input:disabled)': `color-mix(in srgb, ${color['--os-field']} 55%, transparent)`,
    },
    color: { default: color['--os-text'], ':has(input:disabled)': color['--os-border-strong'] },
    cursor: { default: 'text', ':has(input:disabled)': 'not-allowed' },
    outline: { default: null, ':has(input:focus-visible)': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: '6px', ':has(input:focus-visible)': '0px' },
    // For ClearButton.
    '--clear-shown': { default: 1, ':has(input:is(:placeholder-shown, :disabled, :read-only))': 0 },
    '--clear-seen': { default: 'visible', ':has(input:is(:placeholder-shown, :disabled, :read-only))': 'hidden' },
  },
  // Chips go nearly to the edge.
  wrap: { flexWrap: 'wrap', gap: '6px', paddingInlineStart: { default: `calc(${size['--os-space-1']} * 3)`, ':has([data-chip])': '6px' } },
  slot: {
    display: 'inline-flex',
    alignItems: 'center',
    flex: 'none',
    color: color['--os-muted'],
    // A button goes nearly to the edge.
    marginInlineEnd: { default: null, ':last-child:has(> button)': `calc(${size['--os-space-1']} * -2)` },
  },
  inner: {
    boxSizing: 'border-box',
    flex: '1 1 0',
    minWidth: '60px',
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    lineHeight: 'inherit',
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: 'none',
    '::placeholder': { color: color['--os-muted'], opacity: 1 },
  },
})

export const innerClassName = stylex.props(styles.inner).className

type ControlBoxProps = ComponentProps<'div'> & {
  invalid?: Parameters<typeof controlClassName>[0]
  size?: ControlSize
  wrap?: boolean
  start?: ReactNode
  end?: ReactNode
  /** After everything else. */
  mark?: ReactNode
}

export function ControlBox({ invalid, size: height, wrap = false, start, end, mark, children, ...props }: ControlBoxProps) {
  // A press beside the text goes to the text, as in a plain field.
  const focusText = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('input, button, a')) return
    event.preventDefault()
    const input = event.currentTarget.querySelector('input')
    input?.focus()
    // null: a type without a caret, such as email or number.
    if (!input || input.selectionStart === null) return
    const caret = event.clientX < input.getBoundingClientRect().left ? 0 : input.value.length
    input.setSelectionRange(caret, caret)
  }
  return (
    <div {...props} onMouseDown={focusText} className={controlClassName(invalid, [styles.box, wrap && styles.wrap], height)}>
      {hasContent(start) && <span {...stylex.props(styles.slot)}>{start}</span>}
      {children}
      {hasContent(end) && <span {...stylex.props(styles.slot)}>{end}</span>}
      {mark}
    </div>
  )
}
