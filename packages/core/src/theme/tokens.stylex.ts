// Generated from packages/tokens/tokens.json by generate.mjs. Do not edit.
// The keys are literal names, so a theme is plain CSS that sets --os-*.
import * as stylex from '@stylexjs/stylex'

export const color = stylex.defineVars({
  '--os-black': '#000000',
  '--os-bg': '#000000',
  '--os-surface': '#0b0b0c',
  '--os-tile': '#141416',
  '--os-surface-raised': '#28282c',
  '--os-selected': '#55555d',
  '--os-text': '#f5f5f6',
  '--os-muted': '#a0a0a6',
  '--os-border': '#2c2c31',
  '--os-border-strong': '#787880',
  '--os-accent': 'var(--os-text)',
  '--os-on-accent': 'var(--os-bg)',
  '--os-ring': 'color-mix(in srgb, var(--os-accent) 75%, transparent)',
  '--os-field': '#ffffff12',
  '--os-field-hover': '#ffffff1a',
  '--os-mark': '#ffffff26',
  '--os-track': '#55555d',
  '--os-status-backlog': '#929292',
  '--os-status-todo': '#e5e5e5',
  '--os-status-progress': '#3b82f6',
  '--os-status-review': '#a78bfa',
  '--os-status-done': '#22c55e',
  '--os-status-blocked': '#ef4444',
  '--os-priority-p0': '#ff5c5c',
  '--os-priority-p1': '#f59e0b',
  '--os-priority-p2': '#a3a3a3',
  '--os-priority-p3': '#929292',
  '--os-danger': 'var(--os-priority-p0)',
})

export const type = stylex.defineVars({
  '--os-font-sans': 'var(--font-inter, "Inter"), system-ui, sans-serif',
  '--os-font-display': 'var(--os-font-sans)',
  '--os-font-mono': 'var(--font-plex-mono, "IBM Plex Mono"), ui-monospace, monospace',
  '--os-size-display': { default: '80px', '@media (min-width: 640.02px) and (max-width: 1024px)': '60px', '@media (max-width: 640px)': '44px' },
  '--os-size-h1': { default: '44px', '@media (max-width: 640px)': '32px' },
  '--os-size-h2': { default: '30px', '@media (max-width: 640px)': '24px' },
  '--os-size-body': '16px',
  '--os-size-ui': '14px',
  '--os-size-small': '12px',
  '--os-tracking-h1': '-0.04em',
})

export const size = stylex.defineVars({
  '--os-space-1': '4px',
  '--os-space-2': '8px',
  '--os-space-4': '16px',
  '--os-space-6': '24px',
  '--os-space-8': '32px',
  '--os-space-12': '48px',
  '--os-space-16': '64px',
  '--os-radius-sm': '8px',
  '--os-radius': '14px',
  '--os-radius-lg': '20px',
  '--os-radius-full': '999px',
  '--os-radius-control': 'var(--os-radius-full)',
  '--os-radius-field': 'calc(var(--os-radius-sm) + 2px)',
  '--os-radius-row': 'calc(var(--os-radius-sm) + 1px)',
  '--os-stroke': '1px',
  '--os-touch': '44px',
  '--os-control': { default: '36px', '@media (pointer: coarse)': 'var(--os-touch)' },
  '--os-control-step': '8px',
})

export const elevation = stylex.defineVars({
  '--os-shadow-overlay': '0 0 0 1px rgb(255 255 255 / 10%), 0 24px 64px -16px rgb(0 0 0 / 90%)',
  '--os-shadow-card': '0 0 0 1px rgb(255 255 255 / 7%), 0 8px 24px -12px rgb(0 0 0 / 80%)',
})

export const layer = stylex.defineVars({
  '--os-z-overlay': '1000',
  '--os-z-toast': '1001',
})

export const motion = stylex.defineVars({
  '--os-duration-fast': { default: '120ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-base': { default: '170ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-slow': { default: '260ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-morph': { default: '310ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-slide': { default: '280ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-duration-hover': { default: '130ms', '@media (prefers-reduced-motion: reduce)': '0ms' },
  '--os-lead': '0.55',
  '--os-duration-spin': '800ms',
  '--os-duration-loop': '1600ms',
  '--os-duration-reveal': '800ms',
  '--os-ease': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--os-ease-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
  '--os-ease-bounce': 'cubic-bezier(0.34, 1.36, 0.64, 1)',
  '--os-ease-reveal': 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  '--os-ease-morph': 'cubic-bezier(0.35, 0.3, 0.2, 1)',
  '--os-ease-open': 'cubic-bezier(0.4, 0.5, 0.1, 1)',
  '--os-ease-press': 'linear(0, 0.28 7%, 0.83 19%, 1.09 29%, 1.16 37%, 1.1 47%, 0.99 61%, 0.97 69%, 1)',
  '--os-press': '0.05',
})

export const style = stylex.defineVars({
  '--os-orbit': '0',
  '--os-precision': '0',
})
