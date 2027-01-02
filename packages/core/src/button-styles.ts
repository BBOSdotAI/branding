// The look of Button and ButtonLink.
import * as stylex from '@stylexjs/stylex'
import { pressStyles } from './press-styles.ts'
import { color, size, style, type } from './theme/tokens.stylex.ts'

// As in press-styles.ts: StyleX takes no text from another file.
const DOWN = ':not(:disabled):not([aria-disabled="true"]):is(:active, [data-pressed])'
const COARSE = '@media (pointer: coarse)'
const TOUCH = `max(${size['--os-control']}, ${size['--os-touch']})`
const SMALL = `calc(${size['--os-control']} - ${size['--os-control-step']})`
const LARGE = `calc(${size['--os-control']} + ${size['--os-control-step']})`

const P = style['--os-precision']

export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-solid'

export const buttonStyles = stylex.create({
  base: {
    boxSizing: 'border-box',
    // Without [hidden], "display" here would beat the attribute. The same in every component that sets display.
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    justifyContent: 'center',
    gap: size['--os-space-2'],
    flex: 'none',
    maxWidth: '100%',
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    minWidth: { default: null, [COARSE]: size['--os-touch'] }, // a word as short as "OK"
    margin: 0,
    paddingBlock: 0,
    paddingInline: `calc(${size['--os-space-4']} - ${size['--os-space-1']} * ${P})`,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-control'],
    fontFamily: type['--os-font-sans'],
    fontSize: `calc(${type['--os-size-ui']} - 1px * ${P})`,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: 'center',
    textDecoration: 'none',
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  iconOnly: {
    width: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: 0,
  },
  outline: {
    borderColor: { default: color['--os-border'], ':disabled': 'transparent' },
    backgroundColor: {
      default: 'transparent',
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-text']} 6%, transparent)`,
      [DOWN]: color['--os-surface-raised'],
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  // Not :hover alone: in StyleX it beats :disabled.
  secondary: {
    // Precision: a darker patch with a line.
    '--rest': `color-mix(in srgb, ${color['--os-tile']} calc(100% * ${P}), ${color['--os-surface-raised']})`,
    borderColor: `color-mix(in srgb, ${color['--os-border']} calc(100% * ${P}), transparent)`,
    backgroundColor: {
      default: 'var(--rest)',
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-text']} 8%, var(--rest))`,
      [DOWN]: `color-mix(in srgb, ${color['--os-text']} 17%, var(--rest))`,
    },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  primary: {
    backgroundColor: {
      default: color['--os-accent'],
      // More of the page, and white words on an orange or a teal accent are below 4.5:1.
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-accent']} 92%, ${color['--os-bg']})`,
      [DOWN]: `color-mix(in srgb, ${color['--os-accent']} 74%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-on-accent'], ':disabled': color['--os-border-strong'] },
  },
  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':not(:disabled):hover': color['--os-surface-raised'],
      [DOWN]: `color-mix(in srgb, ${color['--os-text']} 8%, ${color['--os-surface-raised']})`,
    },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  danger: {
    backgroundColor: {
      default: `color-mix(in srgb, ${color['--os-danger']} 12%, ${color['--os-bg']})`,
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-danger']} 18%, ${color['--os-bg']})`,
      [DOWN]: `color-mix(in srgb, ${color['--os-danger']} 32%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-danger'], ':disabled': color['--os-border-strong'] },
  },
  'danger-solid': {
    backgroundColor: {
      default: color['--os-danger'],
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-danger']} 88%, ${color['--os-text']})`,
      // More of the page, and the words are below 4.5:1.
      [DOWN]: `color-mix(in srgb, ${color['--os-danger']} 80%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-bg'], ':disabled': color['--os-border-strong'] },
  },
  inactive: {
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-border-strong'],
    cursor: 'not-allowed',
    scale: 'none',
  },
})

export const buttonSizes = stylex.create({
  sm: { minHeight: { default: SMALL, [COARSE]: TOUCH }, gap: '6px', paddingInline: `calc(${size['--os-space-1']} * (3 - 0.5 * ${P}))`, fontSize: `calc(${type['--os-size-ui']} - 1px)` },
  md: {},
  lg: { minHeight: { default: LARGE, [COARSE]: `max(${LARGE}, ${TOUCH})` }, paddingInline: `calc(${size['--os-space-1']} * (5.5 - 1.5 * ${P}))`, fontSize: `calc(${type['--os-size-ui']} + 1px - 1px * ${P})` },
})

/** How a button gives way. */
export const buttonPress = (height: ButtonSize, icon = false) => [pressStyles.base, icon ? pressStyles.icon : height === 'lg' && pressStyles.large]

/** The width of a button with only an icon. */
export const iconSizes = stylex.create({
  sm: { width: { default: SMALL, [COARSE]: TOUCH }, paddingInline: 0 },
  md: {},
  lg: { width: { default: LARGE, [COARSE]: `max(${LARGE}, ${TOUCH})` }, paddingInline: 0 },
})
