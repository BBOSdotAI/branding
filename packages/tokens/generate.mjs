// "node generate.mjs" writes the StyleX variables of packages/core from tokens.json; "--check" fails when they are stale.
import { readFileSync, writeFileSync } from 'node:fs'

export const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'))
export const STYLEX_FILE = new URL('../core/src/theme/tokens.stylex.ts', import.meta.url)

const entries = (group) => Object.entries(tokens[group]).map(([name, token]) => [`--os-${name}`, token.$value, Object.entries(token.$extensions?.media ?? {})])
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

/** The defaults as CSS. In the lowest layer of Tailwind's order, so a theme wins: unlayered, or in "theme" or "base". */
export function toCss() {
  const all = Object.keys(tokens).flatMap(entries)
  const queries = [...new Set(all.flatMap(([, , media]) => media.map(([query]) => query)))]
  const rule = (pairs) => `:root {\n${pairs.map(([name, value]) => `  ${name}: ${value};`).join('\n')}\n}`
  const overrides = queries.map((query) => `@media ${query} {\n${rule(all.flatMap(([name, , media]) => media.filter(([q]) => q === query).map(([, value]) => [name, value])))}\n}`)
  // For the native pickers and scrollbars. Not in base.css, whose layer a theme with "light" could not beat.
  const scheme = ':root {\n  color-scheme: dark;\n}'
  return `@layer theme.os {\n${[scheme, rule(all), ...overrides].join('\n')}\n}\n`
}

export const isCurrent = (text) => text.replaceAll('\r\n', '\n') === toStylex()

if (import.meta.main) {
  if (!process.argv.includes('--check')) writeFileSync(STYLEX_FILE, toStylex())
  else if (!isCurrent(readFileSync(STYLEX_FILE, 'utf8'))) {
    console.error('tokens.stylex.ts is stale: run "pnpm generate" in packages/tokens.')
    process.exitCode = 1
  }
}
