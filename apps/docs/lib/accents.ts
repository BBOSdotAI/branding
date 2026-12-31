import source from './accents.json' with { type: 'json' }

export const ACCENT_COLORS = source.accents
export const ON_ACCENT = source.onAccent

/** Mono is the default of the package: the accent is the colour of the text. */
export const ACCENTS = ['mono', 'blue', 'violet', 'teal', 'orange'] as const
export type Accent = (typeof ACCENTS)[number]

const THEMES = ['dark', 'light'] as const
const declare = (accent: string, onAccent: string) => `--os-accent: ${accent}; --os-on-accent: ${onAccent};`

/** For the page, and for a part of it with a theme of its own. */
export const ACCENT_CSS = Object.entries(ACCENT_COLORS).flatMap(([name, colors]) => THEMES.map((theme) =>
  `[data-accent=${name}][data-theme=${theme}], [data-accent=${name}] [data-theme=${theme}] { ${declare(colors[theme], ON_ACCENT[theme])} }`)).join('\n')

/** The CSS that gives a project this accent. Dark is on :root too, because it is the default of the package. */
export function accentCode(accent: Accent) {
  const rule = (theme: 'dark' | 'light') => accent === 'mono' ? declare('var(--os-text)', 'var(--os-bg)') : declare(ACCENT_COLORS[accent][theme], ON_ACCENT[theme])
  return `:root, [data-theme="dark"] { ${rule('dark')} }\n[data-theme="light"] { ${rule('light')} }\n`
}
