// What a press looks like: it gives way at once, and springs back slowly. A style sets how far with --os-press; 0 turns it off.
import * as stylex from '@stylexjs/stylex'
import { motion } from './theme/tokens.stylex.ts'

// Two :not(), so that it beats the hover of a button. holdPress() sets the attribute.
const DOWN = ':not(:disabled):not([aria-disabled="true"]):is(:active, [data-pressed])'
const REDUCED = '@media (prefers-reduced-motion: reduce)'
const PRESS = motion['--os-press']
const FAST = motion['--os-duration-fast']
const EASE = motion['--os-ease']

export const pressStyles = stylex.create({
  base: {
    // A label at rest snaps to whole pixels and a moving one does not, so it would jump by 1px at both ends of a press.
    // A layer of its own, turned by less than anyone can see, never snaps. Only where a press can come: a page of previews has 100 buttons.
    willChange: { default: null, ':is(:hover, :focus-visible)': 'scale' },
    rotate: '0.02deg',
    scale: { default: 'none', [DOWN]: { default: `calc(1 - ${PRESS})`, [REDUCED]: 'none' } },
    transitionProperty: 'background-color, color, scale',
    transitionDuration: { default: `${FAST}, ${FAST}, ${motion['--os-duration-morph']}`, [DOWN]: `calc(${FAST} * 0.6)`, [REDUCED]: '0s' },
    transitionTimingFunction: { default: `${EASE}, ${EASE}, ${motion['--os-ease-press']}`, [DOWN]: motion['--os-ease-out'] },
  },
  // The same step in pixels, more or less: less of something wide, more of something small.
  large: { scale: { default: 'none', [DOWN]: { default: `calc(1 - 0.7 * ${PRESS})`, [REDUCED]: 'none' } } },
  icon: { scale: { default: 'none', [DOWN]: { default: `calc(1 - 2.4 * ${PRESS})`, [REDUCED]: 'none' } } },
})
