import { type Accent, accentCode, ACCENTS, OWN } from './accents.ts'

export const THEMES = ['light', 'dark', 'system'] as const
export type ThemeChoice = (typeof THEMES)[number]
/** The three styles of packages/tokens. Signal is the default. */
export const STYLES = ['signal', 'orbit', 'precision'] as const
export type StyleChoice = (typeof STYLES)[number]
export const STATUS_COLOURS = ['standard', 'brand'] as const
export type StatusColours = (typeof STATUS_COLOURS)[number]

export const THEME_KEY = 'theme'
export const ACCENT_KEY = 'accent'
/** The picked colour and its values: see ownAccent(). */
export const OWN_KEY = 'own-accent'
export const STYLE_KEY = 'style'
export const STATUS_KEY = 'status-colours'

/** Sets the whole look before the first paint, and again when a choice or the system changes. The preview frames run it too: a "storage" event reaches them. */
export const THEME_SCRIPT = `(() => {
  const light = matchMedia('(prefers-color-scheme: light)')
  const read = (key) => { try { return localStorage.getItem(key) } catch {} }
  const pick = (look, name, key, choices) => {
    const choice = read(key)
    if (choices.includes(choice)) look[name] = choice
    else delete look[name]
  }
  const set = ({ key } = {}) => {
    // Each time: a change of language makes a new <html>.
    const { dataset: look, style } = document.documentElement
    // Another choice leaves the theme alone: a preview can have one of its own.
    if (!key || key === '${THEME_KEY}') {
      const theme = read('${THEME_KEY}')
      look.theme = theme === 'dark' || theme === 'light' ? theme : light.matches ? 'light' : 'dark'
    }
    pick(look, 'style', '${STYLE_KEY}', ${JSON.stringify(STYLES.slice(1))})
    pick(look, 'statusColours', '${STATUS_KEY}', ${JSON.stringify(STATUS_COLOURS.slice(1))})
    pick(look, 'accent', '${ACCENT_KEY}', ${JSON.stringify([...ACCENTS.slice(1), 'own'])})
    const own = (read('${OWN_KEY}') || '').match(/^(#[\\da-f]{6}( |$)){7}$/) && read('${OWN_KEY}').split(' ').slice(1)
    if (look.accent === 'own' && !own) delete look.accent
    for (const [index, name] of ${JSON.stringify(OWN)}.entries()) {
      if (look.accent === 'own') style.setProperty(name, own[index])
      else style.removeProperty(name)
    }
  }
  set()
  light.addEventListener('change', () => set())
  addEventListener('storage', set)
})()`

/** What to paste into a project to have the same look. */
export const themeCode = ({ accent, hex, status, style }: { accent: Accent, hex?: string, status: StatusColours, style: StyleChoice }) =>
  `${style === 'signal' ? '' : `/* <html data-style="${style}"> */\n`}${accentCode(accent, hex, status === 'brand')}`
