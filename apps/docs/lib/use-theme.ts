'use client'

import { useSyncExternalStore } from 'react'
import { type Accent, ACCENTS } from '@/lib/accents'
import { ACCENT_KEY, THEME_KEY, type ThemeChoice, THEMES } from '@/lib/theme'
import { type Press, wipe } from '@/lib/theme-transition'

function onChoice(changed: () => void) {
  window.addEventListener('storage', changed)
  return () => window.removeEventListener('storage', changed)
}

function read<Choice extends string>(key: string, choices: readonly Choice[], standard: Choice) {
  try {
    return choices.find((choice) => choice === localStorage.getItem(key)) ?? standard
  } catch {
    return standard // storage is blocked
  }
}

function save(key: string, choice: string, standard: string) {
  try {
    if (choice === standard) localStorage.removeItem(key)
    else localStorage.setItem(key, choice)
  } catch {}
}

/** The script in the page listens. The browser itself tells only the other pages. Without a key: both choices. */
export const applyTheme = (key?: string) => { window.dispatchEvent(new StorageEvent('storage', { key })) }

export const useThemeChoice = () => useSyncExternalStore(onChoice, () => read(THEME_KEY, THEMES, 'system'), () => 'system' as const)
export const useAccent = () => useSyncExternalStore(onChoice, () => read(ACCENT_KEY, ACCENTS, 'mono'), () => 'mono' as const)

export function chooseTheme(choice: ThemeChoice, press: Press) {
  save(THEME_KEY, choice, 'system')
  const next = choice === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : choice
  const apply = () => applyTheme(THEME_KEY)
  if (next === document.documentElement.dataset.theme) apply()
  else wipe(press, apply)
}

export function chooseAccent(choice: Accent) {
  save(ACCENT_KEY, choice, 'mono')
  applyTheme(ACCENT_KEY)
}

function onTheme(changed: () => void) {
  const observer = new MutationObserver(changed)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** The theme that the page has now. */
export const usePageTheme = () => useSyncExternalStore(onTheme, () => (document.documentElement.dataset.theme === 'light' ? 'light' as const : 'dark' as const), () => 'dark' as const)
