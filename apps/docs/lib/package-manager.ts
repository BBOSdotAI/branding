'use client'

import { useSyncExternalStore } from 'react'

export const MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'] as const
export type Manager = (typeof MANAGERS)[number]

const KEY = '88os-package-manager'
const CHANGED = '88os-package-manager'

function onChange(changed: () => void) {
  window.addEventListener('storage', changed) // another tab
  window.addEventListener(CHANGED, changed)
  return () => { window.removeEventListener('storage', changed); window.removeEventListener(CHANGED, changed) }
}

// For this page when storage is blocked.
let chosen: Manager = 'npm'

function read(): Manager {
  try {
    return MANAGERS.find((manager) => manager === localStorage.getItem(KEY)) ?? chosen
  } catch {
    return chosen
  }
}

/** One choice for every command on the site. */
export const useManager = () => useSyncExternalStore(onChange, read, () => 'npm' as const)

export function chooseManager(manager: Manager) {
  chosen = manager
  try { localStorage.setItem(KEY, manager) } catch {}
  window.dispatchEvent(new Event(CHANGED))
}
