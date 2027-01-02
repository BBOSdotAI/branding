// A card whose title link covers it: one tab stop, and the card wears the focus ring of the link.
import * as stylex from '@stylexjs/stylex'
import { cloneElement, type ReactElement } from 'react'
import { classNames } from './class-names.ts'
import { color, elevation, motion, size } from './theme/tokens.stylex.ts'

export const cardLinkStyles = stylex.create({
  card: {
    position: 'relative',
    boxShadow: { default: elevation['--os-shadow-card'], ':hover': elevation['--os-shadow-overlay'] },
    translate: { default: 'none', ':hover': { default: '0 -3px', '@media (prefers-reduced-motion: reduce)': 'none' } },
    // 2px off the inside of the border, as the ring of the link itself would be.
    outline: { default: null, ':has(:focus-visible)': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':has(:focus-visible)': `calc(2px - ${size['--os-stroke']})` },
    transitionProperty: 'translate, box-shadow',
    transitionDuration: { default: motion['--os-duration-base'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  link: {
    boxSizing: 'border-box',
    color: 'inherit',
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    // Over the border, and longer by what the card is lifted, or a pointer at the lower edge would leave the card and make it fall.
    '::after': { content: '""', position: 'absolute', top: 0, insetInline: 0, bottom: { default: `calc(-1 * ${size['--os-stroke']})`, ':hover': `calc(-3px - ${size['--os-stroke']})` }, borderRadius: size['--os-radius'] },
  },
})

export const coverCard = (link: ReactElement<{ className?: string }>) =>
  cloneElement(link, { className: classNames(stylex.props(cardLinkStyles.link).className, link.props.className) })
