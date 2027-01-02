import seeds from './accents.json' with { type: 'json' }
import colours from './look-colours.json' with { type: 'json' }
import { type Theme, tune, type Tuned } from './tune-colour.ts'

type Name = keyof typeof seeds
type Pair = Record<Theme, Tuned>

const THEMES = ['dark', 'light'] as const
const pair = (hex: string): Pair => ({ dark: tune(hex, 'dark'), light: tune(hex, 'light') })

export const ACCENT_COLORS = Object.fromEntries(Object.entries(seeds).map(([name, hex]) => [name, pair(hex)])) as Record<Name, Pair>

/** Mono is the default of the package: the accent is the colour of the text. */
export const ACCENTS = ['mono', ...Object.keys(seeds) as Name[]] as const
/** own: the colour that a person picked. */
export type Accent = 'mono' | 'own' | Name

/** The variables of an own accent. The script in the page sets them, in this order after the colour itself. */
export const OWN = THEMES.flatMap((theme) => ['accent', 'on', 'ring'].map((part) => `--own-${theme}-${part}`))
/** An own accent as it is kept: the picked colour, then the value of each variable. */
export const ownAccent = (hex: string) => [hex, ...THEMES.flatMap((theme) => Object.values(pair(hex)[theme]))].join(' ')

const ring = (value: string) => `color-mix(in srgb, ${value} 75%, transparent)`
const declare = ({ accent, on, ring: line }: Tuned) => `--os-accent: ${accent}; --os-on-accent: ${on}; --os-ring: ${ring(line)};`
const own = (theme: Theme): Tuned => ({ accent: `var(--own-${theme}-accent)`, on: `var(--own-${theme}-on)`, ring: `var(--own-${theme}-ring)` })

/** For the page, and for a part of it with a theme of its own. */
const rules = (name: string, value: string, body: Record<Theme, string>) => THEMES.map((theme) =>
  `[data-${name}=${value}][data-theme=${theme}], [data-${name}=${value}] [data-theme=${theme}] { ${body[theme]} }`)

/** The colours of the brand for the states. Light needs darker steps of them. */
export const BRAND_STATUS = colours.brandStatus
const declareStatus = (theme: Theme) => Object.entries(BRAND_STATUS[theme]).map(([name, value]) => `--os-${name}: ${value};`).join(' ')
const status = { dark: declareStatus('dark'), light: declareStatus('light') }

export const ACCENT_CSS = [
  ...Object.entries({ ...ACCENT_COLORS, own: { dark: own('dark'), light: own('light') } }).flatMap(([name, { dark, light }]) => rules('accent', name, { dark: declare(dark), light: declare(light) })),
  ...rules('status-colours', 'brand', status),
].join('\n')

const MONO: Tuned = { accent: 'var(--os-text)', on: 'var(--os-bg)', ring: 'var(--os-accent)' }

/** The CSS that gives a project this look. Dark is on :root too, because it is the default of the package. "own" is the picked colour. */
export function accentCode(accent: Accent, hex?: string, brandStatus = false) {
  const pairs = accent === 'own' && hex ? pair(hex) : accent === 'mono' || accent === 'own' ? { dark: MONO, light: MONO } : ACCENT_COLORS[accent]
  const rule = (theme: Theme) => [declare(pairs[theme]), ...(brandStatus ? [status[theme]] : [])].join(' ')
  return `:root, [data-theme="dark"] { ${rule('dark')} }\n[data-theme="light"] { ${rule('light')} }\n`
}
