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
    borderRadius: size['--os-radius-sm'],
    backgroundColor: { default: color['--os-bg'], ':disabled': color['--os-surface-raised'] },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
    fontFamily: type['--os-font-sans'],
    // iOS zooms the page when a focused control is smaller than 16px.
    fontSize: { default: type['--os-size-ui'], '@media (pointer: coarse)': `max(16px, ${type['--os-size-body']})` },
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
    lineHeight: 1.5,
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
    '::placeholder': { color: color['--os-muted'], opacity: 1 },
  },
  // Replaces every border colour above, so an invalid control has no hover colour.
  invalid: {
    borderColor: { default: color['--os-danger'], ':disabled': color['--os-border'] },
    // Shakes once when the error comes. A transition, not an animation, so that a page that loads with an error stays still:
    // the easing goes far outside 0 and 1, and these 0.01px become -4px, 3px, -2px and 1px on the way.
    translate: '0.01px',
    transitionProperty: 'border-color, translate',
    transitionDuration: { default: `${motion['--os-duration-fast']}, ${motion['--os-duration-slow']}`, '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: `${motion['--os-ease']}, linear(0, -400 20%, 300 40%, -200 60%, 100 80%, 1)`,
  },
})

export const controlClassName = (invalid: FieldControl['aria-invalid'], own?: stylex.StyleXStyles) =>
  stylex.props(controlStyles.control, own, invalid && invalid !== 'false' && controlStyles.invalid).className
