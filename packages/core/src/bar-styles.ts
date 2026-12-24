// One look for <progress> and <meter>. The browser would colour a meter green.
import * as stylex from '@stylexjs/stylex'
import { color, size } from './theme/tokens.stylex.ts'

// backgroundImage: Chrome draws a meter with a gradient, which would lie over the colour.
const track = { backgroundColor: 'transparent', backgroundImage: 'none', borderWidth: 0, borderRadius: 0, height: '100%', gridRow: '1 / -1' } // Chrome draws a meter in the middle half of its box
const fill = { backgroundImage: 'none', backgroundColor: { default: color['--os-text'], '@media (forced-colors: active)': 'CanvasText' } }

export const barStyles = stylex.create({
  bar: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    appearance: 'none',
    width: '100%',
    height: '8px',
    margin: 0,
    padding: 0,
    borderWidth: { default: 0, '@media (forced-colors: active)': size['--os-stroke'] },
    borderStyle: { default: 'none', '@media (forced-colors: active)': 'solid' },
    borderColor: 'CanvasText',
    borderRadius: size['--os-radius-sm'],
    backgroundColor: color['--os-border'],
    overflow: 'hidden',
    '::-webkit-progress-bar': track,
    '::-webkit-meter-bar': track,
    '::-webkit-progress-value': fill,
    '::-webkit-meter-optimum-value': fill,
    '::-moz-progress-bar': fill,
    '::-moz-meter-bar': fill,
  },
})
