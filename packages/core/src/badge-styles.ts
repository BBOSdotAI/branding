// The pill of StatusBadge, PriorityTag and the overdue mark of TaskCard.
import * as stylex from '@stylexjs/stylex'
import { color, size, type } from './theme/tokens.stylex.ts'

export const badgeStyles = stylex.create({
  pill: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-2'],
    width: 'fit-content',
    minHeight: '24px',
    margin: 0,
    paddingBlock: 0,
    paddingInline: `calc(${size['--os-space-1']} * 2.5)`,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'], // also on a heading
    fontSize: type['--os-size-small'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  },
})
