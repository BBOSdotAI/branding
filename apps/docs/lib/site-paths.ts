import { componentGroups, componentPath } from './components.ts'
import { DOC_PAGES, docPath } from './docs-pages.ts'
import { TEMPLATE_NAMES, templatePath } from './templates.ts'

/** Every page of the site, without the language in front. */
export const sitePaths = () => [
  '/',
  ...DOC_PAGES.map(({ slug }) => docPath(slug)),
  '/components',
  ...componentGroups().flatMap(({ components }) => components.map(({ slug }) => componentPath(slug))),
  '/templates',
  ...TEMPLATE_NAMES.map(templatePath),
  '/v2',
]
