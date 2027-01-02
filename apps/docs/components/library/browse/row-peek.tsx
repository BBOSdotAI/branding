import * as stylex from '@stylexjs/stylex'
import type { Ref } from 'react'
import { LazyPreview } from '@/components/library/browse/lazy-preview'
import type { CardItem } from '@/lib/library-cards'

const REDUCED = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  peek: {
    position: 'fixed',
    zIndex: 8, // below the header and the filters
    top: 0,
    left: 0,
    width: '320px',
    height: '250px',
    overflow: 'hidden',
    pointerEvents: 'none',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours draw this
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-surface-raised)',
    boxShadow: 'var(--os-shadow-overlay)',
    visibility: { default: 'hidden', '[data-on]': 'visible' },
    opacity: { default: 0, '[data-on]': 1 },
    scale: { default: '0.9', '[data-on]': '1' },
    // Shown anew it starts where the pointer is.
    transitionProperty: { default: 'opacity, scale, visibility', '[data-on]': 'opacity, scale, translate' },
    transitionDuration: { default: 'var(--os-duration-fast)', '[data-on]': { default: 'var(--os-duration-fast), var(--os-duration-base), var(--os-duration-slow)', [REDUCED]: '0s' }, [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
})

const WIDTH = 320
const HEIGHT = 250

/** Beside the pointer, on the page, and left of the short columns. */
export function placePeek(peek: HTMLElement, x: number, y: number, end: number) {
  const left = Math.min(x + 28, end - WIDTH - 12)
  const top = Math.max(76, Math.min(y - HEIGHT / 2, window.innerHeight - HEIGHT - 12))
  peek.style.translate = `${left}px ${top}px`
  peek.dataset.on = ''
}

/** In the list, the item of the row under the mouse. */
export function RowPeek({ item, ref }: { item?: CardItem, ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} aria-hidden {...stylex.props(styles.peek)}>
      {item && <LazyPreview key={item.id} preview={item.preview} />}
    </div>
  )
}
