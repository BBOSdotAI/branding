// Text of a machine: what a tool got and gave, and code in an answer.
import * as stylex from '@stylexjs/stylex'
import { color, size, type } from './theme/tokens.stylex.ts'

const styles = stylex.create({
  box: {
    boxSizing: 'border-box',
    maxHeight: '320px',
    margin: 0,
    padding: size['--os-space-2'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-sm'],
    backgroundColor: color['--os-tile'],
    color: color['--os-text'],
    fontFamily: type['--os-font-mono'],
    fontSize: type['--os-size-small'],
    lineHeight: 1.5,
    overflow: 'auto',
    tabSize: 2,
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  wrap: { overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' },
})

/** It scrolls, so the keyboard must reach it, and what the keyboard reaches needs a name. */
export function CodeBox({ label, wrap, children }: { label: string; wrap?: boolean; children: string }) {
  return <pre tabIndex={0} role="region" aria-label={label} {...stylex.props(styles.box, wrap && styles.wrap)}>{children}</pre>
}
