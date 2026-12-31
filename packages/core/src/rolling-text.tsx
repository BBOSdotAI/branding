'use client'

// A number that changes: only the characters that are new roll in, from left to right.
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { motion } from './theme/tokens.stylex.ts'

const roll = stylex.keyframes({ from: { top: '0.55em', opacity: 0, filter: 'blur(3px)' } })

const styles = stylex.create({
  // Moved with "top" and not a transform, which needs a box of its own: a screen reader would read the characters one by one.
  digit: {
    position: 'relative',
    top: 0,
    animationName: { default: roll, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: motion['--os-duration-slow'],
    animationTimingFunction: motion['--os-ease-bounce'],
    animationFillMode: 'backwards',
  },
  delay: (ms: number) => ({ animationDelay: `${ms}ms` }),
})

/** Plain text until it changes, and its text is the new one at any time. */
export function RollingText({ text }: { text: string }) {
  const [shown, setShown] = useState({ text, before: text })
  if (shown.text !== text) setShown({ text, before: shown.text })
  if (shown.before === shown.text) return text
  return [...text].map((character, index) => character === [...shown.before][index]
    ? character
    : <span key={`${text} ${index}`} {...stylex.props(styles.digit, styles.delay(index * 35))}>{character}</span>)
}
