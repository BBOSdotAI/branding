import * as stylex from '@stylexjs/stylex'
import type { MouseEvent } from 'react'
import { holdPress } from '../hold-press.ts'
import { pressStyles } from '../press-styles.ts'
import { color } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  button: {
    boxSizing: 'border-box',
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    flex: 'none',
    width: '24px',
    height: '24px',
    margin: 0,
    marginInlineEnd: { default: null, ':last-child': '-5px' },
    padding: 0,
    borderWidth: 0,
    borderRadius: '7px',
    backgroundColor: { default: 'transparent', ':hover': color['--os-mark'] },
    color: { default: color['--os-muted'], ':hover': color['--os-text'] },
    cursor: 'pointer',
    opacity: 'var(--clear-shown)',
    visibility: 'var(--clear-seen)',
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    transitionProperty: 'background-color, color, scale, opacity, visibility',
    // As large as a finger.
    '::after': { content: '""', position: 'absolute', inset: { default: 0, '@media (pointer: coarse)': '-10px' } },
  },
  gone: {
    position: 'absolute',
    overflow: 'hidden',
    pointerEvents: 'none',
    whiteSpace: 'pre',
  },
})

/** The old text drifts away, drawn over the field that is empty already. */
function dissolve(input: HTMLInputElement) {
  if (!input.animate || input.type === 'password' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ghost = document.createElement('span')
  ghost.className = stylex.props(styles.gone).className!
  ghost.ariaHidden = 'true'
  ghost.textContent = input.value
  Object.assign(ghost.style, { left: `${input.offsetLeft}px`, top: `${input.offsetTop}px`, width: `${input.offsetWidth}px`, textIndent: `${-input.scrollLeft}px` })
  input.parentElement!.append(ghost)
  ghost.animate({ opacity: 0, translate: '14px -3px', filter: 'blur(6px)' }, { duration: 290, easing: getComputedStyle(input).getPropertyValue('--os-ease-out') }).finished.finally(() => ghost.remove())
}

function clear(event: MouseEvent<HTMLButtonElement>) {
  const input = event.currentTarget.parentElement!.querySelector('input')!
  dissolve(input)
  // React keeps its own setter on the element and would not see the change.
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, '')
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.focus()
}

/** Empties the input beside it. The box hides it while there is nothing to clear. */
export function ClearButton({ label }: { label: string }) {
  return (
    <button type="button" aria-label={label} onPointerDown={holdPress} onClick={clear} {...stylex.props(pressStyles.base, pressStyles.icon, styles.button)}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
    </button>
  )
}
