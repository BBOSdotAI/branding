import * as stylex from '@stylexjs/stylex'
import { media } from '../../../lib/breakpoints.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const SHUT = ':is([data-starting-style], [data-ending-style])'
const CLOSING = '[data-ending-style]'
const GAP = '10px'

const come = stylex.keyframes({ from: { opacity: 0, translate: 'var(--quick-from) 0', filter: 'blur(4px)' } })

export const quickStyles = stylex.create({
  backdrop: {
    position: 'fixed',
    zIndex: 'var(--os-z-overlay)',
    inset: 0,
    backgroundColor: 'color-mix(in srgb, var(--os-black) 60%, transparent)',
    opacity: { default: 1, [SHUT]: 0 },
    transitionProperty: 'opacity',
    transitionDuration: { default: 'var(--os-duration-base)', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease)',
  },
  popup: {
    position: 'fixed',
    zIndex: 'var(--os-z-overlay)',
    inset: 0,
    width: { default: 'calc(100vw - 16px)', [media.tablet]: 'min(1120px, 100vw - 32px)' },
    height: { default: 'calc(100dvh - 24px)', [media.desktop]: 'min(660px, 100dvh - 32px)' },
    margin: 'auto',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: 'calc(var(--os-radius-lg) + 6px)',
    backgroundColor: 'var(--os-surface)',
    boxShadow: 'var(--os-shadow-overlay)',
    color: 'var(--os-text)',
    outline: 'none',
    // shutInto() says where the card is. Open, the edge lies far outside, so that the shadow is not cut.
    opacity: { default: 1, [SHUT]: 0 },
    clipPath: { default: 'inset(-80px round 100px)', [SHUT]: 'var(--quick-clip, inset(6% round 24px))' },
    translate: { default: 'none', [SHUT]: 'var(--quick-away, 0 8px)' },
    transitionProperty: 'clip-path, translate, opacity',
    transitionDuration: {
      default: 'var(--os-duration-morph), var(--os-duration-morph), calc(var(--os-duration-fast) / 2)',
      [REDUCED]: '0s',
      [CLOSING]: { default: 'var(--os-duration-base), var(--os-duration-base), var(--os-duration-fast)', [REDUCED]: '0s' },
    },
    transitionDelay: { default: '0s', [CLOSING]: { default: '0s, 0s, calc(var(--os-duration-base) - var(--os-duration-fast))', [REDUCED]: '0s' } },
    transitionTimingFunction: { default: 'var(--os-ease-open)', [CLOSING]: 'var(--os-ease-out)' },
    // The colour of the card over the content while the shape is still small.
    '::after': {
      content: '""',
      position: 'absolute',
      zIndex: 3,
      inset: 0,
      borderRadius: 'inherit',
      backgroundColor: 'var(--os-tile)',
      pointerEvents: 'none',
      opacity: { default: 0, [SHUT]: 1 },
      transitionProperty: 'opacity',
      transitionDuration: { default: 'var(--os-duration-base)', [REDUCED]: '0s', [CLOSING]: { default: 'var(--os-duration-fast)', [REDUCED]: '0s' } },
      transitionTimingFunction: 'var(--os-ease)',
    },
  },
  body: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 1fr) 340px' },
    alignContent: { default: 'start', [media.desktop]: 'stretch' },
    gap: GAP,
    height: '100%',
    padding: GAP,
    overflowY: { default: 'auto', [media.desktop]: 'hidden' },
    overscrollBehavior: 'contain',
    borderRadius: 'inherit',
  },
  close: { position: 'absolute', zIndex: 2, top: '20px', insetInlineEnd: '20px', backgroundColor: { default: 'var(--os-surface-raised)', [media.desktop]: { default: 'transparent', ':hover': 'var(--os-surface-raised)' } } },

  show: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gridTemplateRows: { default: 'auto', [media.desktop]: 'minmax(0, 1fr) auto' }, gap: GAP, minWidth: 0, minHeight: { default: null, [media.desktop]: 0 } },
  stage: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'safe center',
    height: { default: '300px', [media.tablet]: '400px', [media.desktop]: 'auto' },
    minHeight: 0,
    padding: { default: '20px', [media.tablet]: 'var(--os-space-8)' },
    overflow: 'auto',
    overscrollBehavior: 'contain',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
    outlineOffset: '-2px',
  },
  framed: { gridTemplateRows: 'minmax(0, 1fr)', height: { default: '60dvh', [media.desktop]: 'auto' }, padding: 0, overflow: 'hidden' },
  page: { height: '100%' },
  picture: { containerType: 'size', placeItems: 'center', padding: '20px' },
  // As large as the stage lets it be without cutting it.
  whole: (ratio: number) => ({ width: `min(100%, 100cqh * ${ratio})` }),
  live: { justifyContent: 'center', width: '100%', maxWidth: '560px', marginInline: 'auto' },
  wide: { maxWidth: null },
  knobs: { maxHeight: { default: null, [media.desktop]: '220px' }, overflowY: { default: 'visible', [media.desktop]: 'auto' }, borderRadius: 'var(--os-radius-lg)' },

  side: { display: 'flex', flexDirection: 'column', gap: 'var(--os-space-4)', minWidth: 0, minHeight: { default: null, [media.desktop]: 0 }, padding: { default: '14px 14px 76px', [media.desktop]: '14px 12px 4px 14px' } },
  top: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-2)', minHeight: 'var(--os-control)', paddingInlineEnd: { default: 0, [media.desktop]: '48px' }, color: 'var(--os-muted)', fontSize: 'var(--os-size-small)', fontVariantNumeric: 'tabular-nums' },
  text: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', gap: 'var(--os-space-4)', flexGrow: 1, minHeight: { default: null, [media.desktop]: 0 }, overflowY: { default: 'visible', [media.desktop]: 'auto' }, overflowWrap: 'anywhere' },
  name: { margin: 0, fontSize: '26px', fontWeight: 500, letterSpacing: 'var(--os-tracking-h1)', lineHeight: 1.2 },
  description: { marginTop: '6px', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)' },
  part: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
  label: { margin: 0, color: 'var(--os-muted)', fontFamily: 'var(--os-font-sans)', fontSize: 'var(--os-size-small)', fontWeight: 500 },
  // In reach however long the code is: on a narrow screen it stands on the lower edge of the popup, and the rest scrolls under it.
  end: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    position: { default: 'absolute', [media.desktop]: 'static' },
    zIndex: 1,
    insetInline: 0,
    bottom: 0,
    padding: { default: '12px 24px 20px', [media.desktop]: 0 },
    borderEndStartRadius: 'calc(var(--os-radius-lg) + 6px)',
    borderEndEndRadius: 'calc(var(--os-radius-lg) + 6px)',
    backgroundColor: 'var(--os-surface)',
  },
  full: { flexGrow: 1 },

  come: {
    animationName: { default: come, [REDUCED]: 'none' },
    animationDuration: 'var(--os-duration-slow)',
    animationTimingFunction: 'var(--os-ease-out)',
  },
  from: (way: number) => ({ '--quick-from': `${way * 28}px` }),
})
