// The look of the three text controls: input, textarea and select.
import * as stylex from '@stylexjs/stylex'
import type { FieldControl } from './field/field.tsx'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

export const controlStyles = stylex.create({
  control: {
    boxSizing: 'border-box',
    width: '100%',
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    paddingBlock: size['--os-space-1'],
    paddingInline: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    // Not :hover alone: in StyleX it beats :disabled.
    borderColor: { default: color['--os-border-strong'], ':not(:disabled):hover': color['--os-text'], ':disabled': color['--os-border'] },
    borderRadius: size['--os-radius'],
    backgroundColor: { default: color['--os-bg'], ':disabled': color['--os-surface-raised'] },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
    fontFamily: type['--os-font-sans'],
    // iOS zooms the page when a focused control is smaller than 16px.
    fontSize: { default: type['--os-size-ui'], '@media (pointer: coarse)': `max(16px, ${type['--os-size-body']})` },
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
    lineHeight: 1.5,
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
    '::placeholder': { color: color['--os-muted'], opacity: 1 },
  },
  // Replaces every border colour above, so an invalid control has no hover colour.
  invalid: { borderColor: { default: color['--os-priority-p0'], ':disabled': color['--os-border'] } },
})

export const controlClassName = (invalid: FieldControl['aria-invalid'], own?: stylex.StyleXStyles) =>
  stylex.props(controlStyles.control, own, invalid && invalid !== 'false' && controlStyles.invalid).className
