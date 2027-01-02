// "node generate.mjs" writes the StyleX variables of packages/core from tokens.json; "--check" fails when they are stale.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (file) => {
  const { $extensions, ...groups } = JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))
  return groups
}

/** The default theme, which is dark and names every token. */
export const tokens = read('tokens.json')
/** Only what differs from the default. */
export const light = read('themes/light.json')
/** What each style changes. The defaults are Signal. */
export const styles = { signal: {}, orbit: read('styles/orbit.json'), precision: read('styles/precision.json') }
export const STYLEX_FILE = new URL('../core/src/theme/tokens.stylex.ts', import.meta.url)

const entries = (group, theme = tokens) => Object.entries(theme[group]).map(([name, token]) => [`--os-${name}`, token.$value, Object.entries(token.$extensions?.media ?? {})])
const quote = (text) => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`

function toStylexValue(value, media) {
  if (!media.length) return quote(value)
  return `{ default: ${quote(value)}, ${media.map(([query, override]) => `${quote(`@media ${query}`)}: ${quote(override)}`).join(', ')} }`
}

export function toStylex() {
  const groups = Object.keys(tokens).map((group) => `export const ${group} = stylex.defineVars({
${entries(group).map(([name, value, media]) => `  ${quote(name)}: ${toStylexValue(value, media)},`).join('\n')}
})`)
  return `// Generated from packages/tokens/tokens.json by generate.mjs. Do not edit.
// The keys are literal names, so a theme is plain CSS that sets --os-*.
import * as stylex from '@stylexjs/stylex'

${groups.join('\n\n')}
`
}

const rule = (pairs, selector = ':root') => `${selector} {\n${pairs.map(([name, value]) => `  ${name}: ${value};`).join('\n')}\n}`

/** The values under a selector, and again under each query that changes some of them. */
function rules(all, selector) {
  const queries = [...new Set(all.flatMap(([, , media]) => media.map(([query]) => query)))]
  return [
    rule(all, selector),
    ...queries.map((query) => `@media ${query} {\n${rule(all.flatMap(([name, , media]) => media.filter(([q]) => q === query).map(([, value]) => [name, value])), selector)}\n}`),
  ]
}

/** Every style names every token that any of them changes, so that a part of the page can have one of its own. */
function styleRules() {
  const changed = Object.keys(tokens).map((group) => [group, Object.keys(tokens[group]).filter((name) => Object.values(styles).some((style) => style[group]?.[name]))])
  return Object.entries(styles).flatMap(([style, own]) => rules(
    changed.flatMap(([group, names]) => entries(group, { [group]: Object.fromEntries(names.map((name) => [name, own[group]?.[name] ?? tokens[group][name]])) })),
    `[data-style="${style}"]`,
  ))
}

/** The defaults as CSS. In the lowest layer of Tailwind's order, so a theme wins: unlayered, or in "theme" or "base". */
export function toCss() {
  const all = Object.keys(tokens).flatMap((group) => entries(group))
  // For the native pickers and scrollbars. Not in base.css, whose layer a theme with "light" could not beat.
  const scheme = ':root {\n  color-scheme: dark;\n}'
  // Dark too, for a dark part of a light page.
  const themes = Object.entries({ light, dark: tokens }).map(([name, theme]) => rule(
    [['color-scheme', name], ...Object.keys(light).flatMap((group) => entries(group, theme).filter(([token]) => token.slice(5) in light[group]))],
    `[data-theme="${name}"]`,
  ))
  return `@layer theme.os {\n${[scheme, ...rules(all), ...themes, ...styleRules()].join('\n')}\n}\n`
}

export const isCurrent = (text) => text.replaceAll('\r\n', '\n') === toStylex()

if (import.meta.main) {
  if (!process.argv.includes('--check')) writeFileSync(STYLEX_FILE, toStylex())
  else if (!isCurrent(readFileSync(STYLEX_FILE, 'utf8'))) {
    console.error('tokens.stylex.ts is stale: run "pnpm generate" in packages/tokens.')
    process.exitCode = 1
  }
}
