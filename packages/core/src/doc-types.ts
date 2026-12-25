/** What the docs site and the CLI know about a component. The English file is the source; vi and zh translate its strings. */
export type ComponentDoc = {
  /** The exported component, as it is imported. */
  name: string
  group: 'logo' | 'patterns' | 'motion' | 'buttons' | 'forms' | 'badges' | 'cards' | 'data' | 'overlays' | 'navigation' | 'fabric' | 'agents' | 'states'
  description: string
  /** Every prop of the component's own. Not the native ones, nor children, className, style, ref and key. */
  props: Record<string, { type: string; default?: string; description: string }>
  guidelines: { do: Record<string, string>; dont: Record<string, string> }
  a11y: Record<string, string>
  /** JSX that uses only what the package exports. The check compiles it. */
  examples: Record<string, { title: string; code: string }>
  /** Where the docs page cannot show an example as written: the code it shows instead, next to the written code. */
  previews?: Partial<Record<string, string>>
}

/** The strings of a doc under the same keys: a missing or extra key is a type error. */
export type Translation<Doc extends ComponentDoc> = {
  description: string
  props: Record<keyof Doc['props'], string>
  guidelines: { do: Record<keyof Doc['guidelines']['do'], string>; dont: Record<keyof Doc['guidelines']['dont'], string> }
  a11y: Record<keyof Doc['a11y'], string>
  examples: Record<keyof Doc['examples'], string>
  /** For an example that shows words: the same code with them translated, also those a component writes by itself. The docs show it, next to the English code. */
  previews?: Partial<Record<keyof Doc['examples'], string>>
}
