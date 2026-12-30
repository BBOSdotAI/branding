'use client'

import { useSyncExternalStore } from 'react'
import { THEME_KEY, type ThemeChoice, THEMES } from '@/lib/theme'

function onChoice(changed: () => void) {
  window.addEventListener('storage', changed)
  return () => window.removeEventListener('storage', changed)
}

function readChoice(): ThemeChoice {
  try {
    return THEMES.find((theme) => theme === localStorage.getItem(THEME_KEY)) ?? 'system'
  } catch {
    return 'system' // storage is blocked
  }
}

export const useThemeChoice = () => useSyncExternalStore(onChoice, readChoice, () => 'system' as const)

/** The script in the page listens. The browser itself tells only the other pages. */
export const applyTheme = () => { window.dispatchEvent(new StorageEvent('storage', { key: THEME_KEY })) }

export function chooseTheme(choice: ThemeChoice) {
  try {
    if (choice === 'system') localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, choice)
  } catch {}
  applyTheme()
}

function onTheme(changed: () => void) {
  const observer = new MutationObserver(changed)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** The theme that the page has now. */
export const usePageTheme = () => useSyncExternalStore(onTheme, () => (document.documentElement.dataset.theme === 'light' ? 'light' as const : 'dark' as const), () => 'dark' as const)
