import { routing } from '../i18n/routing.ts'
import { ITEMS, itemPath, kindPath, LIBRARY, previewPath } from './resources.ts'

const LOCALE = `/:locale(${routing.locales.join('|')})`

/** The addresses from before the library and the new home page: 308, so that links and search results move to the new ones. */
export const oldAddresses = () => [
  ['/v2', ''],
  ['/components', LIBRARY],
  ['/templates', kindPath('screen')],
  ...ITEMS.flatMap((item) => item.doc.delivery === 'package'
    ? [[`/components/${item.slug}`, itemPath(item)]]
    : [[`/templates/${item.slug}`, itemPath(item)], [`/preview/${item.slug}`, previewPath(item)]]),
].map(([from, to]) => ({ source: `${LOCALE}${from}`, destination: `/:locale${to}`, permanent: true }))
