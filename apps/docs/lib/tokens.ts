import source from '../../../packages/tokens/tokens.json' with { type: 'json' }

type Token = { $value: string, $extensions?: { media?: Record<string, string> } }

/** The groups of packages/tokens/tokens.json, with the CSS name of each token and what changes it. */
export const TOKEN_GROUPS = (Object.entries(source) as [keyof typeof source, Record<string, Token>][]).map(([id, tokens]) => ({
  id,
  tokens: Object.entries(tokens).map(([name, { $value, $extensions }]) => ({
    name: `--os-${name}`,
    value: $value,
    media: Object.entries($extensions?.media ?? {}).map(([query, value]) => `@media ${query}: ${value}`),
  })),
}))
