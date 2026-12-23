export type Token = { name: string, value: string, mobile?: string }

const variables = (css: string) => [...css.matchAll(/(--os-[\w-]+):\s*([^;]+);/g)]

/** The variables of tokens.css, with the value on a small screen where it differs. */
export function parseTokens(css: string): Token[] {
  const [desktop, ...queries] = css.split('@media')
  const mobile = new Map(variables(queries.find((query) => query.includes('max-width'))!).map(([, name, value]) => [name, value]))
  return variables(desktop).map(([, name, value]) => ({ name, value, ...(mobile.has(name) && { mobile: mobile.get(name) }) }))
}

const startsWith = (prefix: string) => ({ name }: Token) => name.startsWith(prefix)

/** The font variables are shown as typefaces, not here. */
export const TOKEN_GROUPS = [
  { id: 'color', title: 'Color', matches: ({ value }: Token) => value.startsWith('#') },
  { id: 'type-size', title: 'Type size', matches: startsWith('--os-size-') },
  { id: 'spacing', title: 'Spacing', matches: startsWith('--os-space-') },
  { id: 'shape', title: 'Shape', matches: startsWith('--os-radius') },
  { id: 'motion', title: 'Motion', matches: startsWith('--os-duration-') },
]
