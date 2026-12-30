export type Kind = 'primitive' | 'component' | 'block' | 'screen' | 'template' | 'motion' | 'illustration'

/** What the docs site and the CLI know about every item of the library. */
export type ResourceDoc = {
  /** For a component: its export, as it is imported. */
  name: string
  kind: Kind
  /** The topic, across the kinds. */
  group: 'logo' | 'patterns' | 'motion' | 'buttons' | 'forms' | 'badges' | 'cards' | 'data' | 'overlays' | 'navigation' | 'fabric' | 'agents' | 'states'
  status: 'stable' | 'experimental'
  /** package: imported from @88os/core. copy: "88os add" writes its files into the project. */
  delivery: 'package' | 'copy'
  description: string
  /** Other names that people search for, in English: "modal, popup". */
  keywords?: string
  whenToUse?: string[]
  whenNotToUse?: string[]
  aiNotes?: string[]
  /** Other items, as "kind/slug". */
  related?: string[]
}

/** A component of the package. The English file is the source; vi and zh are optional and translate its strings. */
export type ComponentDoc = ResourceDoc & {
  delivery: 'package'
  /** Every prop of the component's own. Not the native ones, nor children, className, style, ref and key. */
  props: Record<string, { type: string; default?: string; description: string }>
  guidelines: { do: Record<string, string>; dont: Record<string, string> }
  a11y: Record<string, string>
  /** JSX that uses only what the package exports. The check compiles it. */
  examples: Record<string, { title: string; code: string }>
  /** Where the docs page cannot show an example as written: the code it shows instead, next to the written code. */
  previews?: Partial<Record<string, string>>
  /** One element of the component that the docs page lets the reader change. props: those to change, each true or false, or one of a few strings. */
  playground?: { code: string; props: string[] }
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
