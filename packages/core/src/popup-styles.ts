// What opens over the page: the surface of Tooltip, Popover and Menu beside their trigger, the motion of Dialog and CommandPalette, the highlight of the rows.
import * as stylex from '@stylexjs/stylex'
import { color, elevation, layer, motion, size, type } from './theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const HIGH_CONTRAST = '@media (forced-colors: active)'
const CLOSING = '[data-ending-style]'

const FAST = motion['--os-duration-fast']
const MORPH = motion['--os-duration-morph']
const HOVER = motion['--os-duration-hover']
// A dialog is larger than a menu, so its edges get more time.
const OPEN = `calc(${MORPH} * 1.2)`
/** What is left of the popup when it has the size of its trigger. */
const REST_X = 'max(0px, 100% - var(--anchor-width))'
const REST_Y = 'max(0px, 100% - var(--anchor-height))'
const SIDEWAYS = ':is([data-side="left"], [data-side="right"])'
const UPRIGHT = ':is([data-side="top"], [data-side="bottom"])'
const MODAL_SHUT = `var(--grow-clip, var(--modal-clip, inset(6% round ${size['--os-radius-lg']})))`
const MODAL_AWAY = `var(--grow-away, var(--modal-away, 0 ${size['--os-space-2']}))`
const SHUT = 'inset(var(--cut-top) var(--cut-right) var(--cut-bottom) var(--cut-left) round min(18px, var(--anchor-height) / 2))'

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
    transformOrigin: 'var(--transform-origin)',
    // It starts with the place and the size of its trigger, then its edges move out.
    '--cut-top': { default: '0px', '[data-side="top"]': REST_Y, [`${SIDEWAYS}[data-align="end"]`]: REST_Y, [`${SIDEWAYS}[data-align="center"]`]: `calc(${REST_Y} / 2)` },
    '--cut-bottom': { default: '0px', '[data-side="bottom"]': REST_Y, [`${SIDEWAYS}[data-align="start"]`]: REST_Y, [`${SIDEWAYS}[data-align="center"]`]: `calc(${REST_Y} / 2)` },
    '--cut-left': { default: '0px', '[data-side="left"]': REST_X, [`${UPRIGHT}[data-align="end"]`]: REST_X, [`${UPRIGHT}[data-align="center"]`]: `calc(${REST_X} / 2)` },
    '--cut-right': { default: '0px', '[data-side="right"]': REST_X, [`${UPRIGHT}[data-align="start"]`]: REST_X, [`${UPRIGHT}[data-align="center"]`]: `calc(${REST_X} / 2)` },
    // Open, it ends far outside, so that the shadow is not cut.
    clipPath: { default: 'inset(-80px round 94px)', '[data-starting-style]': SHUT, [CLOSING]: SHUT },
    transitionProperty: 'clip-path, opacity',
    transitionDuration: { default: `${MORPH}, calc(${FAST} / 2)`, [REDUCED]: '0s', [CLOSING]: { default: FAST, [REDUCED]: '0s' } },
    transitionTimingFunction: { default: motion['--os-ease-open'], [CLOSING]: motion['--os-ease-out'] },
  },
  modal: {
    opacity: { default: 1, '[data-starting-style]': 0, [CLOSING]: 0 },
    // growFrom() says what it starts from. Without that, from a little smaller and lower, or from where --modal-* says.
    clipPath: { default: 'inset(-80px round 100px)', '[data-starting-style]': MODAL_SHUT, [CLOSING]: MODAL_SHUT },
    translate: { default: 'none', '[data-starting-style]': MODAL_AWAY, [CLOSING]: MODAL_AWAY },
    transitionProperty: 'clip-path, translate, opacity',
    transitionDuration: {
      default: `${OPEN}, ${OPEN}, calc(${FAST} / 2)`,
      [REDUCED]: '0s',
      [CLOSING]: { default: `${motion['--os-duration-base']}, ${motion['--os-duration-base']}, ${FAST}`, [REDUCED]: '0s' },
    },
    transitionDelay: { default: '0s', [CLOSING]: { default: `0s, 0s, calc(${motion['--os-duration-base']} - ${FAST})`, [REDUCED]: '0s' } },
    transitionTimingFunction: { default: motion['--os-ease-open'], [CLOSING]: motion['--os-ease-out'] },
    // Covers the content with the colour of the trigger while the shape is still small.
    '::after': {
      content: '""',
      position: 'absolute',
      zIndex: 1,
      inset: 0,
      pointerEvents: 'none',
      backgroundColor: `var(--grow-color, var(--modal-cover, ${color['--os-surface']}))`,
      opacity: { default: 0, '[data-starting-style]': 1, [CLOSING]: 1 },
      transitionProperty: 'opacity',
      transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s', [CLOSING]: { default: FAST, [REDUCED]: '0s' } },
      transitionTimingFunction: motion['--os-ease'],
    },
  },
  backdrop: {
    inset: 0,
    backgroundColor: `color-mix(in srgb, ${color['--os-black']} 50%, transparent)`,
    opacity: { default: 1, '[data-starting-style]': 0, [CLOSING]: 0 },
    transitionProperty: 'opacity',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s', [CLOSING]: { default: motion['--os-duration-fast'], [REDUCED]: '0s' } },
    transitionTimingFunction: motion['--os-ease'],
  },
  // A row of Menu and Combobox.
  row: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-2'],
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: size['--os-space-2'],
    borderRadius: size['--os-radius-row'],
    color: { default: color['--os-text'], '[data-disabled]': color['--os-border-strong'] },
    textDecoration: 'none',
    cursor: { default: 'pointer', '[data-disabled]': 'not-allowed' },
    // Forced colours drop the background of the highlight, which would hide the row that Enter runs.
    outline: { default: 'none', '[data-highlighted]': { default: 'none', [HIGH_CONTRAST]: '2px solid Highlight' } },
    outlineOffset: { default: null, '[data-highlighted]': { default: null, [HIGH_CONTRAST]: '-2px' } },
  },
  // useGlide() says where it is.
  glide: {
    position: 'relative',
    isolation: 'isolate',
    '::before': {
      content: '""',
      position: 'absolute',
      zIndex: -1,
      top: 'var(--glide-top, 0)',
      bottom: 'calc(100% - var(--glide-top, 0px) - var(--glide-height, 0px))',
      borderRadius: size['--os-radius-row'],
      backgroundColor: color['--os-surface-raised'],
      opacity: 'var(--glide-shown, 0)',
      transitionProperty: 'top, bottom, opacity, background-color',
      transitionDuration: { default: `calc(${HOVER} * var(--glide-top-pace, 0)), calc(${HOVER} * var(--glide-bottom-pace, 0)), ${FAST}, ${FAST}`, [REDUCED]: '0s' },
      transitionTimingFunction: motion['--os-ease-out'],
    },
  },
})

export type Side = 'top' | 'bottom' | 'left' | 'right'
