import * as stylex from '@stylexjs/stylex'
import { media } from '../lib/breakpoints.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const ANCHORED = '@supports (top: anchor(bottom))'

export const shared = stylex.create({
  container: {
    width: '100%',
    maxWidth: '1312px',
    marginInline: 'auto',
    paddingInline: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-6)' },
  },
  muted: { color: 'var(--os-muted)' },
  tile: {
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-tile)',
  },
  // A tile with one link in it: the whole tile can be pressed.
  linkTile: {
    position: 'relative',
    backgroundColor: { default: 'var(--os-tile)', ':hover': 'var(--os-surface-raised)' },
    transitionProperty: 'background-color',
    transitionDuration: 'var(--os-duration-fast)',
    outline: { default: null, ':has(:focus-visible)': '2px solid var(--os-ring)' },
    outlineOffset: { default: null, ':has(:focus-visible)': '2px' },
  },
  tileLink: {
    fontWeight: 500,
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0 },
  },
  // Read by screen readers only.
  hidden: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
  // The word of a button that shows only its icon on a narrow screen. It stays the name of the button.
  wideWord: {
    position: { default: 'absolute', [media.desktop]: 'static' },
    width: { default: '1px', [media.desktop]: 'auto' },
    height: { default: '1px', [media.desktop]: 'auto' },
    overflow: 'hidden',
    clipPath: { default: 'inset(50%)', [media.desktop]: 'none' },
    whiteSpace: 'nowrap',
  },
  // A native popover under its button in the header, and at the edge of the page in a browser without anchors.
  headerMenu: {
    position: 'fixed',
    positionAnchor: 'auto',
    top: { default: '60px', [ANCHORED]: 'anchor(bottom)' },
    right: { default: 'var(--os-space-4)', [ANCHORED]: 'anchor(right)' },
    bottom: 'auto',
    left: 'auto',
    margin: 0,
    marginTop: { default: 0, [ANCHORED]: 'var(--os-space-2)' },
    padding: 'var(--os-space-1)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-surface)',
    boxShadow: 'var(--os-shadow-overlay)',
    color: 'var(--os-text)',
    opacity: { default: 0, ':popover-open': { default: 1, '@starting-style': 0 } },
    transform: { default: 'scale(0.97)', ':popover-open': { default: 'none', '@starting-style': 'scale(0.92)' } },
    transformOrigin: 'calc(100% - 24px) 0',
    transitionProperty: 'opacity, transform, display, overlay',
    transitionBehavior: 'allow-discrete',
    transitionDuration: { default: 'var(--os-duration-fast)', ':popover-open': { default: 'var(--os-duration-base)', [REDUCED]: '0s' }, [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  // A row of a menu. Its highlight is the one of the list: useRowGlide() says where it is.
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--os-space-2)',
    width: '100%',
    minHeight: 'var(--os-control)',
    margin: 0,
    paddingBlock: 0,
    paddingInline: 'var(--os-space-2)',
    borderWidth: 0,
    borderRadius: 'var(--os-radius-row)',
    backgroundColor: 'transparent',
    color: 'var(--os-text)',
    fontFamily: 'inherit',
    fontSize: 'var(--os-size-ui)',
    lineHeight: 1.5,
    textAlign: 'start',
    textDecoration: 'none',
    cursor: 'pointer',
    outlineOffset: '-2px',
  },
  tick: { flex: 'none', marginInlineStart: 'auto' },
  glide: {
    position: 'relative',
    isolation: 'isolate',
    '::before': {
      content: '""',
      position: 'absolute',
      zIndex: -1,
      top: 'var(--glide-top, 0)',
      bottom: 'calc(100% - var(--glide-top, 0px) - var(--glide-height, 0px))',
      insetInline: 0,
      borderRadius: 'var(--os-radius-row)',
      backgroundColor: 'var(--os-surface-raised)',
      opacity: 'var(--glide-shown, 0)',
      transitionProperty: 'top, bottom, opacity',
      transitionDuration: { default: 'calc(var(--os-duration-hover) * var(--glide-top-pace, 0)), calc(var(--os-duration-hover) * var(--glide-bottom-pace, 0)), var(--os-duration-fast)', [REDUCED]: '0s' },
      transitionTimingFunction: 'var(--os-ease-out)',
    },
  },
  eyebrow: {
    color: 'var(--os-muted)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
    fontWeight: 400,
    textTransform: 'uppercase',
  },
})
