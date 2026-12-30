// Why something failed, under what failed.
import * as stylex from '@stylexjs/stylex'
import { color, type } from './theme/tokens.stylex.ts'

export const noticeStyles = stylex.create({
  error: { boxSizing: 'border-box', margin: 0, color: color['--os-danger'], fontSize: type['--os-size-ui'], overflowWrap: 'anywhere' },
})
