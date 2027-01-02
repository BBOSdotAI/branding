'use client'

import { useSyncExternalStore } from 'react'
import { type Accent, ownAccent } from '@/lib/accents'
import { ACCENT_KEY, OWN_KEY, STATUS_KEY, type StatusColours, STYLE_KEY, type StyleChoice, THEME_KEY, type ThemeChoice, THEMES } from '@/lib/theme'
import { type Press, wipe } from '@/lib/theme-transition'

function onChoice(changed: () => void) {
  window.addEventListener('storage', changed)
  return () => window.removeEventListener('storage', changed)
}

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null // storage is blocked
  }
}

function save(key: string, choice: string, standard: string) {
  try {
    if (choice === standard) localStorage.removeItem(key)
    else localStorage.setItem(key, choice)
  } catch {}
}

/** The script in the page listens. The browser itself tells only the other pages. Without a key: every choice. */
export const applyTheme = (key?: string) => { window.dispatchEvent(new StorageEvent('storage', { key })) }

export const useThemeChoice = () => useSyncExternalStore(onChoice, () => THEMES.find((choice) => choice === read(THEME_KEY)) ?? 'system', () => 'system' as const)
/** The picked colour, also while another accent is chosen. */
export const useOwnColour = () => useSyncExternalStore(onChoice, () => read(OWN_KEY)?.match(/^#[\da-f]{6}/)?.[0], () => undefined)

export function chooseTheme(choice: ThemeChoice, press: Press) {
  save(THEME_KEY, choice, 'system')
  const next = choice === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : choice
  const apply = () => applyTheme(THEME_KEY)
  if (next === document.documentElement.dataset.theme) apply()
  else wipe(press, apply)
}

function choose(key: string, choice: string, standard: string) {
  save(key, choice, standard)
  applyTheme(key)
}

export const chooseAccent = (choice: Accent) => choose(ACCENT_KEY, choice, 'mono')
export const chooseStyle = (choice: StyleChoice) => choose(STYLE_KEY, choice, 'signal')
export const chooseStatusColours = (choice: StatusColours) => choose(STATUS_KEY, choice, 'standard')

export function chooseOwnColour(hex: string) {
  save(OWN_KEY, ownAccent(hex), '')
  chooseAccent('own')
}

function onLook(changed: () => void) {
  const observer = new MutationObserver(changed)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-accent', 'data-style', 'data-status-colours'] })
  return () => observer.disconnect()
}

/** What the page has now: the script in it has left out a choice that does not exist. */
const useLook = <Choice extends string>(name: string, standard: Choice) => useSyncExternalStore(onLook, () => (document.documentElement.dataset[name] ?? standard) as Choice, () => standard)

export const useAccent = () => useLook<Accent>('accent', 'mono')
export const useStyle = () => useLook<StyleChoice>('style', 'signal')
export const useStatusColours = () => useLook<StatusColours>('statusColours', 'standard')
export const usePageTheme = () => useLook<'dark' | 'light'>('theme', 'dark')
