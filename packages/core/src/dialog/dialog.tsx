'use client'

import { Dialog as Base } from '@base-ui/react/dialog'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { useGrowFrom } from '../grow-from.ts'
import { popupStyles } from '../popup-styles.ts'
import { color, elevation, layer, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  // Above sticky bars of the page. The native <dialog> had the top layer for this.
  layer: { position: 'fixed', inset: 0, zIndex: layer['--os-z-overlay'] },
  popup: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-4'],
    width: `min(480px, calc(100vw - ${size['--os-space-8']}))`,
    height: 'fit-content',
    maxHeight: `calc(100dvh - ${size['--os-space-8']})`,
    margin: 'auto',
    overflow: 'auto',
    padding: size['--os-space-6'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: size['--os-radius-lg'],
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-overlay'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    lineHeight: 1.5,
    outline: 'none',
  },
  title: {
    margin: 0,
    fontFamily: type['--os-font-display'],
    fontSize: type['--os-size-h2'],
    fontWeight: 500,
    letterSpacing: type['--os-tracking-h1'],
    lineHeight: 1.2,
    textWrap: 'balance',
  },
  description: { margin: 0, color: color['--os-muted'] },
  actions: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size['--os-space-2'] },
})

export type DialogProps = {
  /** Names the dialog for screen readers, so it is required. */
  title: ReactNode
  description?: ReactNode
  /** The button that opens the dialog and gets the focus back. */
  trigger?: ReactElement
  /** The row of buttons at the bottom. Put one <DialogClose> in it. */
  actions?: ReactNode
  children?: ReactNode
  className?: string
  /**
   * Where the dialog is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current.
   * A transform or z-index on this element or above it also traps the dialog there.
   */
  container?: Base.Portal.Props['container']
} & Pick<Base.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & Omit<ComponentProps<typeof Base.Popup>, 'title' | 'className' | 'children' | 'render'>

/** A press outside does not close it: that would lose what the person typed. */
export function Dialog({ title, description, trigger, actions, children, className, open, defaultOpen, onOpenChange, container, ...props }: DialogProps) {
  const grow = useGrowFrom()
  return (
    <Base.Root disablePointerDismissal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger ref={grow.trigger} render={trigger} />}
      <Base.Portal container={container ?? undefined}>
        <Base.Backdrop {...stylex.props(styles.layer, popupStyles.backdrop)} />
        <Base.Popup {...props} render={<div ref={grow.popup} />} className={classNames(stylex.props(styles.layer, popupStyles.modal, styles.popup).className, className)}>
          <Base.Title {...stylex.props(styles.title)}>{title}</Base.Title>
          {description && <Base.Description {...stylex.props(styles.description)}>{description}</Base.Description>}
          {children}
          {actions && <div {...stylex.props(styles.actions)}>{actions}</div>}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  )
}

/** Closes the dialog around it: <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>. */
export const DialogClose = Base.Close
