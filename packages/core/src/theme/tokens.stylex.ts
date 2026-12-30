// Generated from packages/tokens/tokens.json by generate.mjs. Do not edit.
// The keys are literal names, so a theme is plain CSS that sets --os-*.
import * as stylex from '@stylexjs/stylex'

export const color = stylex.defineVars({
  '--os-black': '#000000',
  '--os-bg': '#080808',
  '--os-surface': '#151515',
  '--os-surface-raised': '#252525',
  '--os-text': '#ffffff',
  '--os-muted': '#a3a3a3',
  '--os-border': '#303030',
  '--os-border-strong': '#737373',
  '--os-status-backlog': '#8c8c8c',
  '--os-status-todo': '#e5e5e5',
  '--os-status-progress': '#3b82f6',
  '--os-status-review': '#a78bfa',
  '--os-status-done': '#22c55e',
  '--os-status-blocked': '#ef4444',
  '--os-priority-p0': '#ff5c5c',
  '--os-priority-p1': '#f59e0b',
  '--os-priority-p2': '#a3a3a3',
  '--os-priority-p3': '#8c8c8c',
  '--os-danger': 'var(--os-priority-p0)',
})

export const type = stylex.defineVars({
  '--os-font-sans': 'var(--font-inter, "Inter"), system-ui, sans-serif',
  '--os-font-display': 'var(--font-jakarta, "Plus Jakarta Sans"), var(--os-font-sans)',
  '--os-font-mono': 'var(--font-plex-mono, "IBM Plex Mono"), ui-monospace, monospace',
  '--os-size-h1': { default: '48px', '@media (max-width: 640px)': '32px' },
  '--os-size-h2': { default: '30px', '@media (max-width: 640px)': '24px' },
  '--os-size-body': '16px',
  '--os-size-ui': '14px',
  '--os-size-small': '12px',
  '--os-tracking-h1': '-0.02em',
})

export const size = stylex.defineVars({
  '--os-space-1': '4px',
  '--os-space-2': '8px',
  '--os-space-4': '16px',
  '--os-space-6': '24px',
  '--os-space-8': '32px',
  '--os-space-12': '48px',
  '--os-space-16': '64px',
  '--os-radius-sm': '4px',
  '--os-radius': '8px',
  '--os-stroke': '1px',
  '--os-touch': '44px',
  '--os-control': { default: '36px', '@media (pointer: coarse)': 'var(--os-touch)' },
})

export const elevation = stylex.defineVars({
  '--os-shadow-overlay': 'none',
})

export const layer = stylex.defineVars({
  '--os-z-overlay': '1000',
  '--os-z-toast': '1001',
})

export const motion = stylex.defineVars({
  '--os-duration-fast': { default: '120ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-base': { default: '200ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-slow': { default: '320ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-spin': '800ms',
  '--os-duration-loop': '1600ms',
  '--os-duration-reveal': '800ms',
  '--os-ease': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--os-ease-reveal': 'cubic-bezier(0.215, 0.61, 0.355, 1)',
})
