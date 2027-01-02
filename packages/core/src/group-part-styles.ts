// A Button inside a ButtonGroup: the group has the surface, and only the content of the pressed part gives way.
import * as stylex from '@stylexjs/stylex'
import { color, motion, size } from './theme/tokens.stylex.ts'

const DOWN = ':not(:disabled):not([aria-disabled="true"]):is(:active, [data-pressed])'
const COARSE = '@media (pointer: coarse)'
const REDUCED = '@media (prefers-reduced-motion: reduce)'
const FADED = 'color-mix(in srgb, currentColor 45%, transparent)'

export const groupPartStyles = stylex.create({
  part: {
    position: 'relative',
    zIndex: { default: null, ':focus-visible': 1 },
    rotate: 'none',
    scale: 'none',
    willChange: 'auto',
    backgroundColor: 'transparent',
    color: 'inherit',
    '--give': { default: 1, [DOWN]: { default: `calc(1 - 4 * ${motion['--os-press']})`, [REDUCED]: 1 } },
    '--give-time': { default: motion['--os-duration-morph'], [DOWN]: `calc(${motion['--os-duration-fast']} * 0.6)` },
    '--part-ink': { default: null, ':disabled': FADED },
    // The line before it goes away while the thumb is there. Not :first-child: an open menu adds elements around its trigger.
    '::before': {
      content: { default: 'none', ':not(:first-of-type)': '""' },
      position: 'absolute',
      left: 0,
      top: '28%',
      bottom: '28%',
      width: '1px',
      backgroundColor: 'currentColor',
      opacity: 'calc(0.18 * (1 - var(--thumb-shown, 0)))',
      transitionProperty: 'opacity',
      transitionDuration: { default: motion['--os-duration-fast'], [REDUCED]: '0s' },
    },
  },
  icon: { width: { default: `calc(${size['--os-control']} + ${size['--os-space-1']})`, [COARSE]: `max(${size['--os-control']}, ${size['--os-touch']})` } },
  inactive: { '--part-ink': FADED, cursor: 'not-allowed' },
  content: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'inherit',
    minWidth: 0,
    color: 'var(--part-ink, inherit)',
    rotate: '0.02deg', // as in press-styles.ts
    willChange: { default: null, ':hover': 'scale' },
    scale: 'var(--give)',
    transitionProperty: 'scale',
    transitionDuration: { default: 'var(--give-time)', [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-press'],
  },
})

export const groupStyles = stylex.create({
  group: {
    boxSizing: 'border-box',
    position: 'relative',
    isolation: 'isolate',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    width: 'fit-content',
    maxWidth: '100%',
    margin: 0,
    borderRadius: size['--os-radius-control'],
    verticalAlign: 'middle',
    rotate: '0.02deg',
    scale: { default: 'none', ':has([data-pressed])': { default: `calc(1 - 0.4 * ${motion['--os-press']})`, [REDUCED]: 'none' } },
    transitionProperty: 'scale',
    transitionDuration: { default: motion['--os-duration-morph'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-press'],
    '--thumb-ink': { default: '12%', ':has([data-pressed])': '26%' },
  },
  secondary: { backgroundColor: color['--os-surface-raised'], color: color['--os-text'] },
  primary: { backgroundColor: color['--os-accent'], color: color['--os-on-accent'] },
  // placeThumb() says where it is.
  thumb: {
    zIndex: -1,
    top: 0,
    bottom: 0,
    borderRadius: 'inherit',
    backgroundColor: 'color-mix(in srgb, currentColor var(--thumb-ink), transparent)',
    transitionProperty: 'left, right, opacity, background-color',
    transitionDuration: {
      default: `calc(${motion['--os-duration-hover']} * var(--thumb-left-pace, 0)), calc(${motion['--os-duration-hover']} * var(--thumb-right-pace, 0)), ${motion['--os-duration-fast']}`,
      [REDUCED]: '0s',
    },
  },
})
