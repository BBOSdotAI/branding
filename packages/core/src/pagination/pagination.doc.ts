import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Pagination',
  kind: 'primitive',
  group: 'navigation',
  status: 'experimental',
  delivery: 'package',
  description: 'Go to another page of a long list.',
  keywords: 'pager, next, previous',
  related: ['primitive/table', 'component/dense-list', 'primitive/breadcrumb'],
  props: {
    page: { type: 'number', description: 'The page that is shown, from 1.' },
    count: { type: 'number', description: 'How many pages there are. Up to seven, each has its number.' },
    onPageChange: { type: '(page: number) => void', description: 'Called with the page to go to.' },
    label: { type: 'string', default: "'Pagination'", description: 'The name of the navigation for screen readers.' },
    pageLabel: { type: 'string', default: "'Page'", description: 'Before each number, for screen readers: "Page 3".' },
    previousLabel: { type: 'string', default: "'Previous page'", description: 'The name of the first arrow.' },
    nextLabel: { type: 'string', default: "'Next page'", description: 'The name of the last arrow.' },
  },
  guidelines: {
    do: {
      address: 'Keep the page in the address, so that Back and a shared link work.',
    },
    dont: {
      one: 'Do not show it when everything fits on one page.',
    },
  },
  a11y: {
    current: 'The page that is shown has aria-current="page".',
    place: 'A long list always has seven places, so the arrows stay under the pointer.',
  },
  examples: {
    short: { title: 'A few pages', code: '<Pagination page={2} count={5} onPageChange={() => {}} />' },
    long: { title: 'Many pages', code: '<Pagination page={8} count={24} onPageChange={() => {}} />' },
  },
} satisfies ComponentDoc
