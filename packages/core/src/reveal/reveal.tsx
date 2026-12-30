'use client'

import * as stylex from '@stylexjs/stylex'
import { Children, isValidElement, useEffect, useImperativeHandle, useRef, useState, type ComponentProps } from 'react'
import { motion } from '../theme/tokens.stylex.ts'

const rise = stylex.keyframes({ from: { opacity: 0, transform: 'translateY(24px)' } })
const still = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  // The entrance is CSS: it runs before any script, and without one the content still appears.
  item: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    margin: 0,
    animationName: { default: rise, [still]: 'none', '@media print': 'none' },
    animationDuration: motion['--os-duration-reveal'],
    animationTimingFunction: motion['--os-ease-reveal'],
    animationFillMode: 'backwards',
  },
  delay: (ms: number) => ({ animationDelay: `${ms}ms` }),
  // Opacity and not visibility: a keyboard and a screen reader still reach the content.
  waiting: { animationName: 'none', opacity: { default: 0, [still]: 1, '@media print': 1 } },
})

export type RevealProps = ComponentProps<'div'>

/** The children rise one after another: at once when in view, otherwise when scrolled into view. For marketing pages. */
export function Reveal({ children, ref, ...props }: RevealProps) {
  const group = useRef<HTMLDivElement>(null)
  const [waiting, setWaiting] = useState(false)
  useImperativeHandle(ref, () => group.current!, [])
  useEffect(() => {
    // Only what is entirely below the screen is held back: what can be seen must not blink.
    if (group.current!.getBoundingClientRect().top < innerHeight) return
    setWaiting(true)
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setWaiting(false)
      observer.disconnect()
    })
    observer.observe(group.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div {...props} ref={group}>
      {Children.toArray(children).map((child, index) => (
        <div key={isValidElement(child) ? child.key : index} {...stylex.props(styles.item, styles.delay(index * 80), waiting && styles.waiting)}>{child}</div>
      ))}
    </div>
  )
}
