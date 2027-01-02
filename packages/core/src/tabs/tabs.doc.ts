import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Tabs',
  kind: 'primitive',
  group: 'navigation',
  status: 'stable',
  delivery: 'package',
  description: 'Another view of the same data: one panel at a time, chosen from a row of tabs.',
  related: ['component/top-bar'],
  props: {
    tabs: { type: '{ value, label, content }[]', description: 'One tab and its panel each. A panel that is not shown is not on the page, so what was typed in it is lost.' },
    label: { type: 'string', description: 'Names the list of tabs for screen readers, so it is required.' },
    value: { type: 'string', description: 'The open tab, when the project keeps it.' },
    defaultValue: { type: 'string', default: 'the first tab', description: 'The tab that is open on the first render.' },
    onValueChange: { type: '(value: string) => void', description: 'Called when the person chooses a tab.' },
    look: { type: "'pill' | 'line'", default: "'pill'", description: 'A thumb behind the open tab, or a line under it for tabs at the top of a page.' },
  },
  guidelines: {
    do: { same: 'Use tabs for views of the same data: Board, List, Timeline.' },
    dont: {
      pages: 'Do not use tabs to change the page or the URL: use links.',
      typing: 'Do not put a form across tabs: what was typed in a panel is lost when another one opens.',
    },
  },
  a11y: {
    keyboard: 'Tab goes to the open tab, the arrow keys, Home and End change it, and Tab goes on to its panel.',
    contrast: 'The open tab stands on a surface of its own, and has a line around it in high contrast mode.',
  },
  examples: {
    views: { title: 'Views of the tasks', code: '<Tabs label="Task views" tabs={[{ value: \'board\', label: \'Board\', content: \'The board\' }, { value: \'list\', label: \'List\', content: \'The list\' }]} />' },
  },
} satisfies ComponentDoc
