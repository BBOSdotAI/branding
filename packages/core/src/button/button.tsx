'use client'

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, MouseEvent } from 'react'
import { buttonPress, buttonSizes, buttonStyles, iconSizes, type ButtonSize } from '../button-styles.ts'
import { classNames } from '../class-names.ts'
import { holdPress } from '../hold-press.ts'
import { motion } from '../theme/tokens.stylex.ts'

const spin = stylex.keyframes({ to: { transform: 'rotate(1turn)' } })

const styles = stylex.create({
  spinner: {
    '::before': {
      content: '""',
      boxSizing: 'border-box',
      width: '14px',
      height: '14px',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: 'currentColor',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animationName: { default: spin, '@media (prefers-reduced-motion: reduce)': 'none' },
      animationDuration: motion['--os-duration-spin'],
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
    },
  },
})

export type ButtonProps = ComponentProps<'button'> & {
  /** One primary button per screen area. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  /** 28, 36 or 44px high. On a touch screen each is at least 44px. */
  size?: ButtonSize
  /** Shows a spinner and ignores clicks. The button keeps the focus, which `disabled` would lose. */
  loading?: boolean
} & ({ iconOnly?: false } | { iconOnly: true; 'aria-label': string })

export function Button({ variant = 'secondary', size = 'md', loading = false, iconOnly = false, type: buttonType = 'button', className, onClick, onPointerDown, ...props }: ButtonProps) {
  const ariaDisabled = loading || props['aria-disabled']
  const inactive = ariaDisabled === true || ariaDisabled === 'true'
  // Enter in a text field also clicks the submit button, so this stops a second submit too.
  const ignoreClick = (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
  }
  return (
    <button
      {...props}
      type={buttonType}
      aria-busy={loading || props['aria-busy']}
      aria-disabled={ariaDisabled}
      className={classNames(
        stylex.props(buttonStyles.base, buttonPress(size, iconOnly), buttonSizes[size], iconOnly && buttonStyles.iconOnly, iconOnly && iconSizes[size], buttonStyles[variant], inactive && buttonStyles.inactive, loading && styles.spinner).className,
        className,
      )}
      onPointerDown={(event) => {
        if (!inactive) holdPress(event)
        onPointerDown?.(event)
      }}
      onClick={loading ? ignoreClick : onClick}
    />
  )
}
