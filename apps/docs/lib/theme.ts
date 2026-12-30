export const THEMES = ['system', 'dark', 'light'] as const
export type ThemeChoice = (typeof THEMES)[number]

export const THEME_KEY = 'theme'

/** Sets the theme before the first paint, and again when the choice or the system changes. The preview frames run it too: a "storage" event reaches them. */
export const THEME_SCRIPT = `(() => {
  const light = matchMedia('(prefers-color-scheme: light)')
  const set = () => {
    let saved
    try { saved = localStorage.getItem('${THEME_KEY}') } catch {}
    document.documentElement.dataset.theme = saved === 'dark' || saved === 'light' ? saved : light.matches ? 'light' : 'dark'
  }
  set()
  light.addEventListener('change', set)
  addEventListener('storage', set)
})()`
