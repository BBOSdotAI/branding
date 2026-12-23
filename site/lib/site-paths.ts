import { DOC_PAGES, docPath } from './docs-pages.ts'
import type { ExampleGroup } from './kit-examples.ts'

/** Every page of the site, for the sitemap. */
export const sitePaths = (groups: ExampleGroup[]) => [
  '/',
  ...DOC_PAGES.map(({ slug }) => docPath(slug)),
  '/components',
  ...groups.flatMap(({ examples }) => examples.map(({ slug }) => `/components/${slug}`)),
  '/templates',
]
