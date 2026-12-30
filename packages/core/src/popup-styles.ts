// The surface that Tooltip, Popover and Menu open beside their trigger.
import * as stylex from '@stylexjs/stylex'
import { color, elevation, layer, motion, size, type } from './theme/tokens.stylex.ts'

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
    borderColor: color['--os-border'],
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
    opacity: { default: 1, '[data-starting-style]': 0, '[data-ending-style]': 0 },
    transitionProperty: 'opacity',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
})

export type Side = 'top' | 'bottom' | 'left' | 'right'
