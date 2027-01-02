import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Breadcrumb',
  kind: 'primitive',
  group: 'navigation',
  status: 'experimental',
  delivery: 'package',
  description: 'The way from the top level to this page.',
  keywords: 'path, crumbs',
  related: ['component/top-bar', 'component/page-header', 'primitive/pagination'],
  props: {
    items: { type: '{ label: string; href?: string; render?: ReactElement }[]', description: 'From the top level down. The last one is this page. render takes the link of a router. Without a link an item is only a word, such as "…".' },
    label: { type: 'string', default: "'Breadcrumb'", description: 'The name of the navigation for screen readers.' },
  },
  guidelines: {
    do: {
      names: 'Use the same names as the titles of the pages.',
      long: 'With more than four levels, put "…" in the place of those in the middle.',
    },
    dont: {
      flat: 'Do not use it where there is only one level.',
    },
  },
  a11y: {
    current: 'The last item has aria-current="page". The arrows between the items are not read.',
  },
  examples: {
    basic: { title: 'Three levels', code: '<Breadcrumb items={[{ label: \'Projects\', href: \'#projects\' }, { label: \'Task OS\', href: \'#task-os\' }, { label: \'Settings\' }]} />' },
    long: { title: 'Some left out', code: '<Breadcrumb items={[{ label: \'Projects\', href: \'#projects\' }, { label: \'…\' }, { label: \'Agents\', href: \'#agents\' }, { label: \'Publish Agent\' }]} />' },
  },
} satisfies ComponentDoc
