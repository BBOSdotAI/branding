import { DOC_PAGES, DOCS, docHref } from './docs-pages.ts'
import { byKind, ITEMS, itemPath, kindPath, LIBRARY } from './resources.ts'
import { CHANGELOG } from './site.ts'

/** Every page of the site, without the language in front. */
export const sitePaths = () => [
  '/',
  DOCS,
  ...DOC_PAGES.map(({ path }) => docHref(path)),
  LIBRARY,
  ...byKind().map(({ kind }) => kindPath(kind)),
  ...ITEMS.map(itemPath),
  CHANGELOG,
]
