import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Select',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'One choice from a list, with the select of the browser. Put option elements inside. className, style and hidden go to the outer element, ref and every other prop to the select.',
  keywords: 'dropdown, picker',
  related: ['primitive/radio', 'primitive/input', 'component/command-palette'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the field, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the field.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the field invalid.' },
    size: { type: "'sm' | 'md' | 'lg' | number", default: "'md'", description: '28, 36 or 44px high. On a touch screen each is at least 44px. A number is the size attribute of the browser, in rows.' },
  },
  guidelines: {
    do: {
      many: 'Use it for a list too long for radio buttons.',
    },
    dont: {
      few: 'Do not use it to choose between two or three things the person should compare: use radio buttons.',
    },
  },
  a11y: {
    native: 'The browser draws the list, so the keyboard and the screen reader work as everywhere else.',
    touch: 'On a touch screen the field is at least --os-touch (44px) high and its text at least 16px.',
  },
  examples: {
    priority: { title: 'Select', code: '<Select label="Priority" name="priority" defaultValue="P2"><option value="P0">P0 Critical</option><option value="P1">P1 High</option><option value="P2">P2 Normal</option><option value="P3">P3 Low</option></Select>' },
  },
} satisfies ComponentDoc
