// A card whose title link covers it: one tab stop, and the card wears the focus ring of the link.
import * as stylex from '@stylexjs/stylex'
import { cloneElement, type ReactElement } from 'react'
import { classNames } from './class-names.ts'
import { color, motion, size } from './theme/tokens.stylex.ts'

export const cardLinkStyles = stylex.create({
  card: {
    position: 'relative',
    borderColor: { default: color['--os-border'], ':hover': color['--os-border-strong'] },
    // 2px off the inside of the border, as the ring of the link itself would be.
    outline: { default: null, ':has(:focus-visible)': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':has(:focus-visible)': `calc(2px - ${size['--os-stroke']})` },
    transitionProperty: 'border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  link: {
    boxSizing: 'border-box',
    color: 'inherit',
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0, borderRadius: size['--os-radius'] },
  },
})

export const coverCard = (link: ReactElement<{ className?: string }>) =>
  cloneElement(link, { className: classNames(stylex.props(cardLinkStyles.link).className, link.props.className) })
