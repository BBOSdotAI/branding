// The look of the three text controls: input, textarea and select.
import * as stylex from '@stylexjs/stylex'
import type { FieldControl } from './field/field.tsx'
import { color, motion, size, style, type } from './theme/tokens.stylex.ts'

const MORE = '@media (prefers-contrast: more)'
const DANGER = color['--os-danger']
// Precision: the faintest line.
const LINE = `color-mix(in srgb, ${color['--os-text']} calc(6% * ${style['--os-precision']}), transparent)`

export const controlStyles = stylex.create({
  control: {
    boxSizing: 'border-box',
    width: '100%',
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    paddingBlock: size['--os-space-1'],
    paddingInline: `calc(${size['--os-space-1']} * 3)`,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    // At rest a field is a lighter patch without a line. Forced colours draw this border.
    borderColor: { default: LINE, [MORE]: color['--os-border-strong'] },
    borderRadius: size['--os-radius-field'],
    // Not :hover alone: in StyleX it beats :disabled.
    backgroundColor: {
      default: color['--os-field'],
      ':not(:disabled, :focus-visible):hover': color['--os-field-hover'],
      ':disabled': `color-mix(in srgb, ${color['--os-field']} 55%, transparent)`,
    },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
    fontFamily: type['--os-font-sans'],
    // iOS zooms the page when a focused control is smaller than 16px.
    fontSize: { default: type['--os-size-ui'], '@media (pointer: coarse)': `max(16px, ${type['--os-size-body']})` },
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
    lineHeight: 1.5,
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    // The ring closes in on the field.
    outlineOffset: { default: '6px', ':focus-visible': '0px' },
    transitionProperty: 'background-color, outline-offset, scale',
    transitionDuration: { default: `${motion['--os-duration-fast']}, ${motion['--os-duration-base']}, ${motion['--os-duration-morph']}`, '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: `${motion['--os-ease']}, ${motion['--os-ease-out']}, ${motion['--os-ease-press']}`,
    '::placeholder': { color: color['--os-muted'], opacity: 1 },
  },
  invalid: {
    borderColor: { default: 'transparent', [MORE]: DANGER },
    backgroundColor: { default: `color-mix(in srgb, ${DANGER} 13%, transparent)`, ':disabled': `color-mix(in srgb, ${DANGER} 7%, transparent)` },
    outlineColor: DANGER,
    // Shakes once when the error comes. A transition, not an animation, so that a page that loads with an error stays still:
    // the easing goes far outside 0 and 1, and these 0.01px become -4px, 3px, -2px and 1px on the way.
    translate: '0.01px',
    transitionProperty: 'background-color, outline-offset, scale, translate',
    transitionDuration: { default: `${motion['--os-duration-fast']}, ${motion['--os-duration-base']}, ${motion['--os-duration-morph']}, ${motion['--os-duration-slow']}`, '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: `${motion['--os-ease']}, ${motion['--os-ease-out']}, ${motion['--os-ease-press']}, linear(0, -400 20%, 300 40%, -200 60%, 100 80%, 1)`,
  },
})

/** 28, 36 or 44px high. On a touch screen each is at least 44px. */
export type ControlSize = 'sm' | 'md' | 'lg'

const COARSE = '@media (pointer: coarse)'
const TEXT = `max(16px, ${type['--os-size-body']})`
const LARGE = `calc(${size['--os-control']} + ${size['--os-control-step']})`

const sizes = stylex.create({
  sm: {
    paddingBlock: `calc(${size['--os-space-1']} / 2)`,
    minHeight: { default: `calc(${size['--os-control']} - ${size['--os-control-step']})`, [COARSE]: `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: `calc(${size['--os-space-1']} * 2.5)`,
    fontSize: { default: `calc(${type['--os-size-ui']} - 1px)`, [COARSE]: TEXT },
  },
  md: {},
  lg: { minHeight: { default: LARGE, [COARSE]: `max(${LARGE}, ${size['--os-touch']})` }, paddingInline: `calc(${size['--os-space-1']} * 3.5)`, fontSize: { default: `calc(${type['--os-size-ui']} + 1px)`, [COARSE]: TEXT } },
})

export const controlClassName = (invalid: FieldControl['aria-invalid'], own?: stylex.StyleXStyles, height: ControlSize = 'md') =>
  stylex.props(controlStyles.control, sizes[height], own, invalid && invalid !== 'false' && controlStyles.invalid).className
