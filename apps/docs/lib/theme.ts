import { ACCENTS } from './accents.ts'

export const THEMES = ['light', 'dark', 'system'] as const
export type ThemeChoice = (typeof THEMES)[number]

export const THEME_KEY = 'theme'
export const ACCENT_KEY = 'accent'

/** Sets the theme and the accent before the first paint, and again when a choice or the system changes. The preview frames run it too: a "storage" event reaches them. */
export const THEME_SCRIPT = `(() => {
  const light = matchMedia('(prefers-color-scheme: light)')
  const read = (key) => { try { return localStorage.getItem(key) } catch {} }
  const set = ({ key } = {}) => {
    const look = document.documentElement.dataset
    // A new accent leaves the theme alone: a preview can have one of its own.
    if (key !== '${ACCENT_KEY}') {
      const theme = read('${THEME_KEY}')
      look.theme = theme === 'dark' || theme === 'light' ? theme : light.matches ? 'light' : 'dark'
    }
    const accent = read('${ACCENT_KEY}')
    if (${JSON.stringify(ACCENTS.slice(1))}.includes(accent)) look.accent = accent
    else delete look.accent
  }
  set()
  light.addEventListener('change', set)
  addEventListener('storage', set)
})()`
