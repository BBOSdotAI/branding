// The look of the table of Table, and of the numbers under LineChart.
import * as stylex from '@stylexjs/stylex'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

export const tableStyles = stylex.create({
  table: {
    boxSizing: 'border-box',
    width: '100%',
    margin: 0,
    borderCollapse: 'collapse',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  // thead, tbody and tr
  part: { boxSizing: 'border-box' },
  row: {
    boxSizing: 'border-box',
    backgroundColor: { default: null, ':hover': `color-mix(in srgb, ${color['--os-text']} 6%, transparent)` },
    transitionProperty: 'background-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  cell: {
    boxSizing: 'border-box',
    height: size['--os-touch'],
    paddingBlock: 0,
    paddingInline: size['--os-space-4'],
    borderWidth: 0,
    borderStyle: 'none',
    borderColor: 'currentColor',
    borderBottomWidth: size['--os-stroke'],
    borderBottomStyle: 'solid',
    borderBottomColor: color['--os-border'],
  },
  last: { borderBottomWidth: 0, borderBottomStyle: 'none', borderBottomColor: 'currentColor' },
  head: { color: color['--os-muted'], fontWeight: 500, textAlign: 'left' },
  mono: { color: color['--os-muted'], fontFamily: type['--os-font-mono'], fontSize: type['--os-size-small'] },
  wrap: { minWidth: '200px', paddingBlock: size['--os-space-2'], overflowWrap: 'anywhere', whiteSpace: 'normal' },
  numeric: { textAlign: 'right' },
  // The cell is as wide as the table. Capped by the screen, not the frame: a container query would collapse a Table
  // whose parent sizes to its content.
  empty: {
    position: 'sticky',
    insetInlineStart: size['--os-space-4'],
    paddingBlock: size['--os-space-2'],
    width: 'max-content',
    maxWidth: `calc(100vw - ${size['--os-space-16']} - ${size['--os-space-4']})`,
    whiteSpace: 'normal',
  },
  // An opaque row, hover included, so that what scrolls under the pinned cell does not show through it.
  pinnedRow: { backgroundColor: { default: color['--os-bg'], ':hover': `color-mix(in srgb, ${color['--os-text']} 6%, ${color['--os-bg']})` } },
  pinned: {
    position: 'sticky',
    insetInlineStart: 0,
    zIndex: 1,
    boxShadow: { default: null, '@media (max-width: 640px)': `inset calc(-1 * ${size['--os-stroke']}) 0 ${color['--os-border']}` },
  },
  pinnedHead: { backgroundColor: color['--os-bg'] },
  pinnedCell: { backgroundColor: 'inherit' },
  pinContent: { width: 'max-content', maxWidth: 'min(40vw, 320px)', whiteSpace: 'normal', overflowWrap: 'anywhere' },
})
