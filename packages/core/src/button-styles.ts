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
    borderRadius: size['--os-radius'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: 'center',
    textDecoration: 'none',
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    transitionProperty: 'background-color, border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  iconOnly: {
    width: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: 0,
  },
  // Not :hover alone: in StyleX it beats :disabled.
  secondary: {
    borderColor: { default: color['--os-border-strong'], ':not(:disabled):hover': color['--os-text'], ':disabled': color['--os-border'] },
    backgroundColor: { default: color['--os-bg'], ':not(:disabled):hover': color['--os-surface-raised'], ':disabled': color['--os-surface-raised'] },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  primary: {
    borderColor: { default: color['--os-text'], ':not(:disabled):hover': 'transparent', ':disabled': color['--os-border'] },
    backgroundColor: {
      default: color['--os-text'],
      ':not(:disabled):hover': `color-mix(in srgb, ${color['--os-text']} 88%, ${color['--os-bg']})`,
      ':disabled': color['--os-surface-raised'],
    },
    color: { default: color['--os-bg'], ':disabled': color['--os-border-strong'] },
  },
  ghost: {
    borderColor: { default: 'transparent', ':disabled': color['--os-border'] },
    backgroundColor: { default: 'transparent', ':not(:disabled):hover': color['--os-surface-raised'], ':disabled': color['--os-surface-raised'] },
    color: { default: color['--os-text'], ':disabled': color['--os-border-strong'] },
  },
  danger: {
    borderColor: { default: color['--os-priority-p0'], ':disabled': color['--os-border'] },
    backgroundColor: { default: color['--os-bg'], ':not(:disabled):hover': color['--os-surface-raised'], ':disabled': color['--os-surface-raised'] },
    color: { default: color['--os-priority-p0'], ':disabled': color['--os-border-strong'] },
  },
  inactive: {
    borderColor: color['--os-border'],
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-border-strong'],
    cursor: 'not-allowed',
  },
})
