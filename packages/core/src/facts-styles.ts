// A list of facts: the term, then its value, in two columns.
import * as stylex from '@stylexjs/stylex'
import { color, size, type } from './theme/tokens.stylex.ts'

export const factsStyles = stylex.create({
  list: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr)',
    columnGap: size['--os-space-4'],
    rowGap: size['--os-space-1'],
    margin: 0,
    fontSize: type['--os-size-ui'],
  },
  term: { boxSizing: 'border-box', color: color['--os-muted'] },
  value: { boxSizing: 'border-box', margin: 0 },
})
