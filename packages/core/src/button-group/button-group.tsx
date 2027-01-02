'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type PointerEvent, useMemo, useRef } from 'react'
import { ButtonGroupContext } from '../button-group-context.ts'
import type { ButtonSize } from '../button-styles.ts'
import { classNames } from '../class-names.ts'
import { groupStyles } from '../group-part-styles.ts'
import { thumbStyles } from '../thumb-styles.ts'
import { placeThumb } from '../use-thumb.ts'

export type ButtonGroupProps = Omit<ComponentProps<'div'>, 'role'> & {
  /** Names the group for screen readers. */
  label: string
  variant?: 'primary' | 'secondary'
  /** Of every button in it: 28, 36 or 44px high. */
  size?: ButtonSize
}

/** Buttons that belong together, as one button with parts. A Button in it takes the look and the size of the group. */
export function ButtonGroup({ label, variant = 'secondary', size = 'md', className, children, onPointerOver, onPointerLeave, ...props }: ButtonGroupProps) {
  const context = useMemo(() => ({ size }), [size])
  const left = useRef<number>(undefined)
  const hide = (group: HTMLElement) => {
    left.current = undefined
    group.style.setProperty('--thumb-shown', '0')
  }
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const group = event.currentTarget
    const part = (event.target as Element).closest<HTMLElement>('button')
    // Not one in a popup that was opened from here: its events come through React.
    if (part?.offsetParent !== group || part.matches(':disabled, [aria-disabled="true"]')) hide(group)
    else if (part.offsetLeft !== left.current) left.current = placeThumb(group, part, left.current)
  }
  return (
    <ButtonGroupContext value={context}>
      <div
        {...props}
        role="group"
        aria-label={label}
        className={classNames(stylex.props(groupStyles.group, groupStyles[variant]).className, className)}
        onPointerOver={(event) => {
          follow(event)
          onPointerOver?.(event)
        }}
        onPointerLeave={(event) => {
          hide(event.currentTarget)
          onPointerLeave?.(event)
        }}
      >
        <span aria-hidden="true" {...stylex.props(thumbStyles.thumb, groupStyles.thumb)} />
        {children}
      </div>
    </ButtonGroupContext>
  )
}
