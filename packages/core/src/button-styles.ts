// The look of Button and ButtonLink.
import * as stylex from '@stylexjs/stylex'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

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
    margin: 0,
    paddingBlock: 0,
    paddingInline: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-full'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: 'center',
    textDecoration: 'none',
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    scale: { default: 'none', ':not(:disabled):active': { default: '0.96', '@media (prefers-reduced-motion: reduce)': 'none' } },
    transitionProperty: 'background-color, color, scale',
    transitionDuration: {
      default: `${motion['--os-duration-fast']}, ${motion['--os-duration-fast']}, ${motion['--os-duration-slow']}`,
      ':active': motion['--os-duration-fast'],
      '@media (prefers-reduced-motion: reduce)': '0s',
    },
    transitionTimingFunction: `${motion['--os-ease']}, ${motion['--os-ease']}, ${motion['--os-ease-bounce']}`,
  },
  iconOnly: {
    width: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: 0,
  },
  // Not :hover alone: in StyleX it beats :disabled.
  secondary: {
    backgroundColor: {
      default: color['--os-surface-raised'],
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-text']} 8%, ${color['--os-surface-raised']})`,
    },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  primary: {
    backgroundColor: {
      default: color['--os-accent'],
      // More of the page, and white words on an orange or a teal accent are below 4.5:1.
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-accent']} 92%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-on-accent'], ':disabled': color['--os-border-strong'] },
  },
  ghost: {
    backgroundColor: { default: 'transparent', ':not(:disabled):hover': color['--os-surface-raised'] },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  danger: {
    backgroundColor: {
      default: `color-mix(in srgb, ${color['--os-danger']} 12%, ${color['--os-bg']})`,
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-danger']} 18%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-danger'], ':disabled': color['--os-border-strong'] },
  },
  inactive: {
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-border-strong'],
    cursor: 'not-allowed',
    scale: 'none',
  },
})
