import { DOC_PAGES, docPath } from './docs-pages.ts'
import { byKind, ITEMS, itemPath, kindPath, LIBRARY } from './resources.ts'
import { CHANGELOG } from './site.ts'

/** Every page of the site, without the language in front. */
export const sitePaths = () => [
  '/',
  ...DOC_PAGES.map(({ slug }) => docPath(slug)),
  LIBRARY,
  ...byKind().map(({ kind }) => kindPath(kind)),
  ...ITEMS.map(itemPath),
  CHANGELOG,
]
