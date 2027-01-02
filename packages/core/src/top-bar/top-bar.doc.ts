import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'TopBar',
  kind: 'component',
  group: 'navigation',
  status: 'stable',
  delivery: 'package',
  description: 'The top of each screen: where you are, and one general action.',
  keywords: 'header, navbar, breadcrumbs',
  related: ['component/page-header', 'component/app-dock', 'component/command-palette'],
  props: {
    brand: { type: '{ label: ReactNode, href?: string, render?: ReactElement }', description: 'The name at the start: the Logo component, or words. With href or render it is a link; render takes the link of a router.' },
    crumbs: { type: '{ label, href, render? }[]', description: 'Where this page is, the outermost first. The last one is the current page, and the only one shown on a screen of 640px or less.' },
    crumbsLabel: { type: 'string', default: "'Breadcrumb'", description: 'Your own word that names the breadcrumb.' },
  },
  guidelines: {
    do: { one: 'Put one general action, or the state of the page, inside the TopBar.' },
    dont: { many: 'Do not fill it with buttons: it has no room on a phone.' },
  },
  a11y: {
    landmarks: 'A header with a named navigation. The current page is marked, and the slashes are not read where the browser supports it.',
    touch: 'On a touch screen its links are at least --os-touch (44px) high.',
  },
  examples: {
    bar: { title: 'Top bar', code: '<TopBar brand={{ label: <Logo />, href: \'#home\' }} crumbs={[{ label: \'Projects\', href: \'#projects\' }, { label: \'Task OS\', href: \'#task-os\' }]}><Button variant="primary">Create task</Button></TopBar>' },
  },
} satisfies ComponentDoc
