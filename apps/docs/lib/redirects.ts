import { routing } from '../i18n/routing.ts'
import { docHref } from './docs-pages.ts'
import { ITEMS, itemPath, kindPath, LIBRARY, previewPath } from './resources.ts'

const LOCALE = `/:locale(${routing.locales.join('|')})`

/** They were primitives before. */
const NOW_COMPONENTS = ['app-dock', 'command-palette', 'dense-list', 'empty-state', 'kpi-tile', 'line-chart', 'page-header', 'section-title', 'top-bar']

/** The addresses from before the library, the new home page and the groups of the docs: 308, so that links and search results move to the new ones. */
export const oldAddresses = () => [
  ['/v2', ''],
  ['/components', LIBRARY],
  ['/templates', kindPath('screen')],
  ['/docs/overview', docHref('introduction/overview')],
  ['/docs/colors', docHref('foundations/colors')],
  ['/docs/typography', docHref('foundations/typography')],
  ['/docs/layout', docHref('foundations/layout')],
  ['/docs/elevation-depth', docHref('foundations/elevation')],
  ['/docs/shapes', docHref('foundations/shapes')],
  ['/docs/icons', docHref('foundations/icons')],
  ['/docs/tokens', docHref('tokens/css-variables')],
  ['/docs/motion-micro-interaction', docHref('foundations/motion')],
  ['/docs/voice-content-strategy', docHref('foundations/voice')],
  ['/docs/components', docHref('library/components')],
  ['/docs/dos-and-donts', docHref('resources/dos-and-donts')],
  ...NOW_COMPONENTS.map((slug) => [`${kindPath('primitive')}/${slug}`, `${kindPath('component')}/${slug}`]),
  ...ITEMS.flatMap((item) => item.doc.delivery === 'package'
    ? [[`/components/${item.slug}`, itemPath(item)]]
    : [[`/templates/${item.slug}`, itemPath(item)], [`/preview/${item.slug}`, previewPath(item)]]),
].map(([from, to]) => ({ source: `${LOCALE}${from}`, destination: `/:locale${to}`, permanent: true }))
