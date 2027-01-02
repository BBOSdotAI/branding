'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type MouseEvent, useContext } from 'react'
import { ButtonGroupContext } from '../button-group-context.ts'
import { buttonPress, buttonSizes, buttonStyles, iconSizes, type ButtonSize, type ButtonVariant } from '../button-styles.ts'
import { classNames } from '../class-names.ts'
import { groupPartStyles } from '../group-part-styles.ts'
import { holdPress } from '../hold-press.ts'
import { StatusMark } from '../status-mark.tsx'
import { motion, size as space, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  // Closed it takes no room, not even the gap, so the words glide aside when a mark comes.
  slot: {
    display: 'inline-flex',
    flex: 'none',
    width: 0,
    marginInlineEnd: `calc(-1 * ${space['--os-space-2']})`,
    fontSize: '14px',
    lineHeight: 1,
    transitionProperty: 'width, margin',
    transitionDuration: { default: motion['--os-duration-base'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  small: { marginInlineEnd: '-6px' },
  open: { width: '14px', marginInlineStart: '-2px', marginInlineEnd: 0 },
  busy: { cursor: 'progress' },
  shortcut: {
    display: { default: 'inline', '@media (pointer: coarse)': 'none' },
    marginInlineEnd: '-3px',
    color: 'color-mix(in srgb, currentColor 65%, transparent)',
    fontFamily: type['--os-font-mono'],
    fontSize: type['--os-size-small'],
    lineHeight: 1,
  },
})

export type ButtonProps = ComponentProps<'button'> & {
  /** One primary button per screen area. */
  variant?: ButtonVariant
  /** 28, 36 or 44px high. On a touch screen each is at least 44px. */
  size?: ButtonSize
  /** Shows that it works and ignores clicks. The button keeps the focus, which `disabled` would lose. */
  loading?: boolean
  /** Shows a tick, which the mark of `loading` turns into. The button can still be pressed. */
  done?: boolean
  /** The key that does the same, such as "N". It is only shown: the page listens for it. */
  shortcut?: string
} & ({ iconOnly?: false } | { iconOnly: true; 'aria-label': string })

export function Button({ variant = 'secondary', size: ownSize = 'md', loading, done, shortcut, iconOnly = false, type: buttonType = 'button', className, children, onClick, onPointerDown, ...props }: ButtonProps) {
  const group = useContext(ButtonGroupContext)
  const size = group?.size ?? ownSize
  const ariaDisabled = loading || props['aria-disabled']
  const inactive = !loading && (ariaDisabled === true || ariaDisabled === 'true')
  const marked = loading || done
  // Enter in a text field also clicks the submit button, so this stops a second submit too.
  const ignoreClick = (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
  }
  const mark = (loading !== undefined || done !== undefined) && (!iconOnly || marked) && (
    <span {...stylex.props(styles.slot, size === 'sm' && styles.small, (marked || iconOnly) && styles.open)}>
      <StatusMark bare state={loading ? 'running' : done ? 'done' : 'none'} />
    </span>
  )
  const content = (
    <>
      {mark}
      {!(iconOnly && marked) && children}
      {shortcut && !iconOnly && <kbd aria-hidden="true" {...stylex.props(styles.shortcut)}>{shortcut}</kbd>}
    </>
  )
  return (
    <button
      {...props}
      type={buttonType}
      aria-busy={loading || props['aria-busy']}
      aria-disabled={ariaDisabled}
      className={classNames(
        stylex.props(
          buttonStyles.base, buttonPress(size, iconOnly), buttonSizes[size], iconOnly && buttonStyles.iconOnly, iconOnly && iconSizes[size],
          group ? groupPartStyles.part : buttonStyles[variant], group && iconOnly && groupPartStyles.icon,
          inactive && (group ? groupPartStyles.inactive : buttonStyles.inactive), loading && styles.busy,
        ).className,
        className,
      )}
      onPointerDown={(event) => {
        if (!inactive && !loading) holdPress(event)
        onPointerDown?.(event)
      }}
      onClick={loading ? ignoreClick : onClick}
    >
      {group ? <span {...stylex.props(groupPartStyles.content)}>{content}</span> : content}
    </button>
  )
}
