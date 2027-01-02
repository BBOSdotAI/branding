// The thumb behind the chosen item of SegmentedControl and Pagination.
import * as stylex from '@stylexjs/stylex'
import { motion } from './theme/tokens.stylex.ts'

export const thumbStyles = stylex.create({
  // useThumb() says where it is.
  thumb: {
    boxSizing: 'border-box',
    position: 'absolute',
    left: 'var(--thumb-left, 0)',
    right: 'calc(100% - var(--thumb-left, 0px) - var(--thumb-width, 0px))',
    opacity: 'var(--thumb-shown, 0)',
    pointerEvents: 'none',
    transitionProperty: 'left, right',
    transitionDuration: {
      default: `calc(${motion['--os-duration-morph']} * var(--thumb-left-pace, 0)), calc(${motion['--os-duration-morph']} * var(--thumb-right-pace, 0))`,
      '@media (prefers-reduced-motion: reduce)': '0s',
    },
    transitionTimingFunction: motion['--os-ease-morph'],
  },
})
