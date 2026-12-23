import * as stylex from '@stylexjs/stylex'

/** The keys are literal names, so a theme is plain CSS that sets --os-*. */
export const color = stylex.defineVars({
  '--os-black': '#000000',
  '--os-bg': '#080808',
  '--os-surface': '#151515',
  '--os-surface-raised': '#252525',
  '--os-text': '#ffffff',
  '--os-muted': '#a3a3a3',
  '--os-border': '#303030',
  '--os-border-strong': '#737373',
  '--os-priority-p0': '#ff5c5c',
})

export const type = stylex.defineVars({
  '--os-font-sans': 'var(--font-inter, "Inter"), system-ui, sans-serif',
  '--os-font-display': 'var(--font-jakarta, "Plus Jakarta Sans"), var(--os-font-sans)',
  '--os-size-h2': { default: '30px', '@media (max-width: 640px)': '24px' },
  '--os-size-body': '16px',
  '--os-size-ui': '14px',
})

export const size = stylex.defineVars({
  '--os-space-2': '8px',
  '--os-space-4': '16px',
  '--os-space-6': '24px',
  '--os-space-8': '32px',
  '--os-radius': '8px',
  '--os-stroke': '1px',
  '--os-control': { default: '36px', '@media (pointer: coarse)': '44px' },
})

export const motion = stylex.defineVars({
  '--os-duration-fast': { default: '120ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-slow': { default: '320ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-ease': 'cubic-bezier(0.4, 0, 0.2, 1)',
})
