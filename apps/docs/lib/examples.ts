import type { Locale } from 'next-intl'
import type { ComponentType } from 'react'
import { PREVIEWS } from '@/generated/previews'
import type { ComponentEntry } from '@/lib/component-entry'
import type { Value } from '@/lib/playground-code'

export type Example = { key: string, title: string, lang?: 'en', code: string, Preview: ComponentType }

/** The examples of a component in the language of the page, and the element that the page lets the reader change. */
export async function readExamples({ slug, en, code, ...entry }: ComponentEntry, locale: Locale) {
  const previews = await PREVIEWS[slug]() as Record<string, ComponentType>
  const titles = locale === 'en' ? undefined : entry[locale]?.examples
  const examples: Example[] = Object.entries(code).map(([key, code]) => ({
    key,
    title: titles?.[key] ?? en.examples[key].title,
    lang: locale === 'en' || titles ? undefined : 'en',
    code,
    Preview: previews[`${locale}_${key}`],
  }))
  return { examples, Playground: previews.playground as ComponentType<Record<string, Value>> | undefined }
}
