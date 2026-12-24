// The surface every card is made of.
import * as stylex from '@stylexjs/stylex'
import { color, size, type } from './theme/tokens.stylex.ts'

export const cardStyles = stylex.create({
  card: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    gap: size['--os-space-2'],
    minWidth: 0,
    margin: 0,
    padding: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: color['--os-border'],
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },
  heading: { boxSizing: 'border-box', margin: 0, fontFamily: type['--os-font-sans'], fontSize: type['--os-size-body'], fontWeight: 600 },
  mono: { boxSizing: 'border-box', margin: 0, color: color['--os-muted'], fontFamily: type['--os-font-mono'], fontSize: type['--os-size-small'] },
  muted: { boxSizing: 'border-box', margin: 0, color: color['--os-muted'], fontSize: type['--os-size-ui'] },
})
