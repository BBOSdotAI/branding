'use client'

import { Popover as Base } from '@base-ui/react/popover'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { ButtonGroupContext } from '../button-group-context.ts'
import { classNames } from '../class-names.ts'
import { popupStyles, type Side } from '../popup-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  popup: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-2'],
    width: 'min(320px, var(--available-width))',
    padding: size['--os-space-4'],
    overflow: 'auto',
  },
  title: { boxSizing: 'border-box', margin: 0, fontFamily: type['--os-font-sans'], fontSize: type['--os-size-ui'], fontWeight: 500, lineHeight: 1.5 },
  description: { boxSizing: 'border-box', margin: 0, color: color['--os-muted'] },
})

export type PopoverProps = Omit<ComponentProps<typeof Base.Popup>, 'title' | 'className' | 'children' | 'render'> & {
  /** Names the popover for screen readers, so it is required. */
  title: ReactNode
  description?: ReactNode
  /** The button that opens it and gets the focus back. */
  trigger: ReactElement
  children?: ReactNode
  side?: Side
  /** Which edge of the trigger it lines up with. */
  align?: 'start' | 'center' | 'end'
  className?: string
  /** Where the popover is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
} & Pick<Base.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'>

/** A press outside closes it, so it holds nothing that would be lost. */
export function Popover({ title, description, trigger, children, side = 'bottom', align = 'start', className, container, open, defaultOpen, onOpenChange, ...props }: PopoverProps) {
  return (
    <Base.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Base.Trigger render={trigger} />
      <Base.Portal container={container ?? undefined}>
        <Base.Positioner side={side} align={align} sideOffset={6} collisionPadding={8} {...stylex.props(popupStyles.positioner)}>
          <Base.Popup {...props} className={classNames(stylex.props(popupStyles.popup, styles.popup).className, className)}>
            <Base.Title {...stylex.props(styles.title)}>{title}</Base.Title>
            {description && <Base.Description {...stylex.props(styles.description)}>{description}</Base.Description>}
            <ButtonGroupContext value={null}>{children}</ButtonGroupContext>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}

/** Closes the popover around it: <PopoverClose render={<Button />}>Done</PopoverClose>. */
export const PopoverClose = Base.Close
