import * as stylex from '@stylexjs/stylex'
import { color, motion, size, style, type } from '../theme/tokens.stylex.ts'

const DOWN = ':not(:disabled):is(:active, [data-pressed])'
const REDUCED = '@media (prefers-reduced-motion: reduce)'
const LINE = `0 -1px color-mix(in srgb, ${color['--os-text']} 8%, transparent)`

export const listStyles = stylex.create({
  trigger: {
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-2'],
    backgroundColor: {
      default: color['--os-field'],
      ':is([data-popup-open], :hover):not(:disabled)': color['--os-field-hover'],
      ':disabled': `color-mix(in srgb, ${color['--os-field']} 55%, transparent)`,
    },
    textAlign: 'start',
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    scale: { default: 'none', [DOWN]: { default: `calc(1 - 0.3 * ${motion['--os-press']})`, [REDUCED]: 'none' } },
    '--sub': { default: color['--os-muted'], ':disabled': color['--os-border-strong'] },
  },
  value: { flex: '1 1 0', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  placeholder: { color: 'var(--sub)' },
  arrows: {
    flex: 'none',
    color: 'var(--sub)',
    scale: { default: 'none', '[data-popup-open]': '1 0.55' },
    transitionProperty: 'scale',
    transitionDuration: { default: motion['--os-duration-base'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  popup: { display: 'flex', flexDirection: 'column', width: 'max(var(--anchor-width), 200px)', maxHeight: 'min(var(--available-height), 360px)' },
  list: {
    minHeight: 0,
    padding: size['--os-space-1'],
    overflowY: 'auto',
    scrollPaddingBlock: '32px',
    scrollbarWidth: 'thin',
    outline: 'none',
    '::before': { insetInline: size['--os-space-1'] },
  },
  row: { paddingBlock: '6px', paddingInlineStart: '32px', paddingInlineEnd: '10px', '--sub': { default: color['--os-muted'], '[data-disabled]': color['--os-border-strong'] } },
  text: { display: 'grid', flex: '1 1 0', minWidth: 0 },
  description: { color: 'var(--sub)', fontSize: `calc(${type['--os-size-small']} + 0.5px)`, lineHeight: 1.4 },
  meta: { flex: 'none', color: 'var(--sub)', fontFamily: type['--os-font-mono'], fontSize: type['--os-size-small'] },
  group: { marginTop: { default: null, ':not(:first-child)': '6px' }, paddingTop: { default: null, ':not(:first-child)': size['--os-space-1'] }, boxShadow: { default: null, ':not(:first-child)': LINE } },
  groupLabel: { paddingBlock: '6px 4px', paddingInline: '10px', color: color['--os-muted'], fontSize: type['--os-size-small'], fontWeight: 500 },
  // useTick() says where it is. Orbit and Precision have it jump.
  tick: {
    position: 'absolute',
    top: 'calc(var(--tick-top, 0px) - 7px)',
    left: '13px',
    display: 'flex',
    color: color['--os-accent'],
    fontSize: '14px',
    lineHeight: 1,
    pointerEvents: 'none',
    transitionProperty: 'top',
    transitionDuration: { default: `calc(${motion['--os-duration-slide']} * 0.55 * var(--tick-pace, 0) * (1 - ${style['--os-orbit']} - ${style['--os-precision']}))`, [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-morph'],
  },
})
