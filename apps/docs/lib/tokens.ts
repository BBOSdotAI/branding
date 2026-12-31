import light from '../../../packages/tokens/themes/light.json' with { type: 'json' }
import source from '../../../packages/tokens/tokens.json' with { type: 'json' }

type Token = { $value: string, $extensions?: { media?: Record<string, string> } }

const { $extensions: foundation, ...groups } = source
const lightGroups: { [group: string]: unknown } = light
const lightOf = (group: string) => lightGroups[group] as Record<string, Token> | undefined

/** The values are not final: what shows them says so. */
export const TEMPORARY = foundation.status === 'temporary'
/** For the browser's own bars. */
export const PAGE_COLORS = { dark: source.color.bg.$value, light: light.color.bg.$value }
/** What a look of this foundation may use, for the brand check. */
export const STYLE_RULES = foundation.rules

/** The groups of packages/tokens/tokens.json, with the CSS name of each token and what changes it. */
export const TOKEN_GROUPS = (Object.entries(groups) as [keyof typeof groups, Record<string, Token>][]).map(([id, tokens]) => ({
  id,
  tokens: Object.entries(tokens).map(([name, { $value, $extensions }]) => ({
    name: `--os-${name}`,
    value: $value,
    light: lightOf(id)?.[name]?.$value,
    media: Object.entries($extensions?.media ?? {}).map(([query, value]) => `@media ${query}: ${value}`),
  })),
}))
