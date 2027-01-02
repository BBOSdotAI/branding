'use client'

import { Tooltip as Base } from '@base-ui/react/tooltip'
import * as stylex from '@stylexjs/stylex'
import { cloneElement, useId, type ComponentProps, type ReactElement } from 'react'
import { classNames } from '../class-names.ts'
import { elementOf } from '../element-of.ts'
import { popupStyles, type Side } from '../popup-styles.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  popup: {
    width: 'max-content',
    maxWidth: 'min(280px, var(--available-width))',
    paddingBlock: size['--os-space-1'],
    paddingInline: size['--os-space-2'],
    borderRadius: size['--os-radius-sm'],
    backgroundColor: color['--os-text'],
    boxShadow: 'none',
    color: color['--os-bg'],
    clipPath: 'none',
    transform: { default: 'none', '[data-starting-style]': 'scale(0.8)', '[data-ending-style]': 'scale(0.9)' },
    transitionProperty: 'transform, opacity',
    transitionDuration: {
      default: `${motion['--os-duration-base']}, ${motion['--os-duration-fast']}`,
      '@media (prefers-reduced-motion: reduce)': '0s',
      '[data-ending-style]': { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    },
    transitionTimingFunction: motion['--os-ease-out'],
    fontSize: type['--os-size-small'],
    fontWeight: 500,
  },
})

export type TooltipProps = Omit<ComponentProps<typeof Base.Popup>, 'className' | 'children' | 'render'> & {
  /** A few words that add to the trigger. Nobody on a touch screen sees them. */
  text: string
  /** The element that has the focus, such as a Button. */
  trigger: ReactElement
  side?: Side
  className?: string
  /** Where the tooltip is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
} & Pick<Base.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'>

export function Tooltip({ text, trigger, side = 'top', className, container, open, defaultOpen, onOpenChange, ...props }: TooltipProps) {
  const id = useId()
  const element = elementOf(trigger) as ReactElement<ComponentProps<'button'>>
  const describedBy = [element.props['aria-describedby'], id].filter(Boolean).join(' ')
  return (
    <Base.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Base.Trigger render={cloneElement(element, { 'aria-describedby': describedBy })} />
      {/* Always there: Base UI adds the tooltip for the eye only, and too late for a screen reader. */}
      <span id={id} hidden>{text}</span>
      <Base.Portal container={container ?? undefined}>
        <Base.Positioner side={side} sideOffset={6} collisionPadding={8} {...stylex.props(popupStyles.positioner)}>
          <Base.Popup role="tooltip" {...props} className={classNames(stylex.props(popupStyles.popup, styles.popup).className, className)}>{text}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
