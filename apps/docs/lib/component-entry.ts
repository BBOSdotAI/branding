import type { ComponentDoc, Translation } from '../../../packages/core/src/doc-types.ts'
import type { Playground } from './playground-code.ts'

/** One component, as scripts/generate-previews.mjs writes it to generated/docs.ts. */
export type ComponentEntry = {
  slug: string
  en: ComponentDoc
  /** Missing while the docs are in English only. */
  vi?: Translation<ComponentDoc>
  zh?: Translation<ComponentDoc>
  imports: string
  /** The code of each example, formatted, as the page shows and copies it. */
  code: Record<string, string>
  playground?: Playground
}
