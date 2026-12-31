// What opens over the page: the surface of Tooltip, Popover and Menu beside their trigger, the motion of Dialog and CommandPalette, the highlight of the rows.
import * as stylex from '@stylexjs/stylex'
import { color, elevation, layer, motion, size, type } from './theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const CLOSING = '[data-ending-style]'

export const popupStyles = stylex.create({
  // The same layer as Dialog. One opened from a dialog comes later in the page, so it lies on top.
  positioner: { zIndex: layer['--os-z-overlay'], outline: 'none' },
  popup: {
    boxSizing: 'border-box',
    maxWidth: 'var(--available-width)',
    maxHeight: 'var(--available-height)',
    margin: 0,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-overlay'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
    outline: 'none',
    opacity: { default: 1, '[data-starting-style]': 0, [CLOSING]: 0 },
    // It grows from its trigger.
    transform: { default: 'none', '[data-starting-style]': 'scale(0.92)', [CLOSING]: 'scale(0.97)' },
    transformOrigin: 'var(--transform-origin)',
    transitionProperty: 'opacity, transform',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s', [CLOSING]: { default: motion['--os-duration-fast'], [REDUCED]: '0s' } },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  modal: {
    opacity: { default: 1, '[data-starting-style]': 0, [CLOSING]: 0 },
    transform: {
      default: 'none',
      '[data-starting-style]': `translateY(${size['--os-space-2']}) scale(0.94)`,
      [CLOSING]: `translateY(${size['--os-space-1']}) scale(0.97)`,
    },
    transitionProperty: 'opacity, transform',
    transitionDuration: { default: motion['--os-duration-slow'], [REDUCED]: '0s', [CLOSING]: { default: motion['--os-duration-fast'], [REDUCED]: '0s' } },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  backdrop: {
    inset: 0,
    backgroundColor: `color-mix(in srgb, ${color['--os-black']} 50%, transparent)`,
    opacity: { default: 1, '[data-starting-style]': 0, [CLOSING]: 0 },
    transitionProperty: 'opacity',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s', [CLOSING]: { default: motion['--os-duration-fast'], [REDUCED]: '0s' } },
    transitionTimingFunction: motion['--os-ease'],
  },
  // useGlide() says where it is.
  glide: {
    position: 'relative',
    isolation: 'isolate',
    '::before': {
      content: '""',
      position: 'absolute',
      zIndex: -1,
      top: 0,
      height: 'var(--glide-height, 0)',
      borderRadius: size['--os-radius-sm'],
      backgroundColor: color['--os-surface-raised'],
      opacity: 'var(--glide-shown, 0)',
      transform: 'translateY(var(--glide-top, 0))',
      transitionProperty: 'transform, height, opacity, background-color',
      transitionDuration: {
        default: `var(--glide-time, ${motion['--os-duration-base']}), var(--glide-time, ${motion['--os-duration-base']}), ${motion['--os-duration-fast']}`,
        [REDUCED]: '0s',
      },
      transitionTimingFunction: motion['--os-ease-out'],
    },
  },
})

export type Side = 'top' | 'bottom' | 'left' | 'right'
