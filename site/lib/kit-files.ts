import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Locale } from 'next-intl'
import vi from '@/messages/examples.vi.json'
import zh from '@/messages/examples.zh.json'
import kitVi from '@/messages/kit.vi.json'
import kitZh from '@/messages/kit.zh.json'
import { loadGroups, translateGroups } from './kit-examples.ts'
import { translateMarkup } from './translate-markup.ts'

/** Reads a file of the kit copy. Every page is static, so this runs during the build and never for a request. */
export const readKit = (path: string) => readFileSync(join(process.cwd(), '88os', path), 'utf8').replaceAll('\r\n', '\n')

/** DESIGN.md for people. An AI gets the English file of the kit. A translation has the same sections in the same order; tests/design-translations.test.mjs checks it. */
export const readDesign = (locale: Locale) => locale === 'en' ? readKit('DESIGN.md')
  : readFileSync(join(process.cwd(), 'content', `design.${locale}.md`), 'utf8').replaceAll('\r\n', '\n')

/** The kit itself holds the English texts. */
const EXAMPLE_TEXTS = { en: {}, vi, zh }

export const kitGroups = (locale: Locale) => translateGroups(loadGroups(readKit), EXAMPLE_TEXTS[locale])

const PREVIEW_TEXTS: Record<Locale, Record<string, string>> = { en: {}, vi: kitVi, zh: kitZh }

/** For previews only: the code that people copy stays in English. */
export const previewHtml = (code: string, locale: Locale) => translateMarkup(code, (text) => PREVIEW_TEXTS[locale][text] ?? text)
