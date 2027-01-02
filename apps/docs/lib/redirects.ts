import { routing } from '../i18n/routing.ts'
import { docHref, DOCS, type DocPath } from './docs-pages.ts'
import { ITEMS, itemPath, kindPath, LIBRARY, previewPath } from './resources.ts'

const LOCALE = `/:locale(${routing.locales.join('|')})`

/** They were primitives before. */
const NOW_COMPONENTS = ['app-dock', 'command-palette', 'dense-list', 'empty-state', 'kpi-tile', 'line-chart', 'page-header', 'section-title', 'top-bar']

/** The docs pages from before the six groups. */
const MOVED_DOCS: Record<string, DocPath> = {
  'introduction/overview': 'getting-started/introduction',
  'introduction/philosophy': 'resources/philosophy',
  'introduction/architecture': 'resources/architecture',
  'foundations/layout': 'foundations/spacing',
  'foundations/shapes': 'foundations/radius',
  'foundations/elevation': 'foundations/shadows',
  'foundations/voice': 'guidelines/voice',
  'tokens/architecture': 'theming/tokens',
  'tokens/css-variables': 'theming/css-variables',
  'tokens/themes': 'theming/dark-and-light',
  'library/primitives': 'components/primitives',
  'library/components': 'components/components',
  'library/blocks-and-screens': 'components/screens',
  'customization/theming': 'theming/custom-themes',
  'customization/styling': 'theming/styling',
  'customization/extending': 'theming/extending',
  'resources/accessibility': 'guidelines/accessibility',
  'resources/dos-and-donts': 'guidelines/best-practices',
}

/** The addresses from before the library, the new home page and the groups of the docs: 308, so that links and search results move to the new ones. */
export const oldAddresses = () => [
  ['/v2', ''],
  ['/components', LIBRARY],
  ['/templates', kindPath('screen')],
  ['/docs/overview', docHref('getting-started/introduction')],
  ['/docs/colors', docHref('foundations/colors')],
  ['/docs/typography', docHref('foundations/typography')],
  ['/docs/layout', docHref('foundations/spacing')],
  ['/docs/elevation-depth', docHref('foundations/shadows')],
  ['/docs/shapes', docHref('foundations/radius')],
  ['/docs/icons', docHref('foundations/icons')],
  ['/docs/tokens', docHref('theming/css-variables')],
  ['/docs/motion-micro-interaction', docHref('foundations/motion')],
  ['/docs/voice-content-strategy', docHref('guidelines/voice')],
  ['/docs/components', docHref('components/components')],
  ['/docs/dos-and-donts', docHref('guidelines/best-practices')],
  ...Object.entries(MOVED_DOCS).map(([from, to]) => [`${DOCS}/${from}`, docHref(to)]),
  ...NOW_COMPONENTS.map((slug) => [`${kindPath('primitive')}/${slug}`, `${kindPath('component')}/${slug}`]),
  ...ITEMS.flatMap((item) => item.doc.delivery === 'package'
    ? [[`/components/${item.slug}`, itemPath(item)]]
    : [[`/templates/${item.slug}`, itemPath(item)], [`/preview/${item.slug}`, previewPath(item)]]),
].map(([from, to]) => ({ source: `${LOCALE}${from}`, destination: `/:locale${to}`, permanent: true }))
