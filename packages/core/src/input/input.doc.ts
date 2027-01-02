import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Input',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'One line of text the person types. className, style and hidden go to the outer element, ref and every other prop to the input.',
  keywords: 'text field',
  related: ['primitive/textarea', 'primitive/select', 'primitive/field', 'screen/login'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the field, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the field.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the field invalid.' },
    size: { type: "'sm' | 'md' | 'lg' | number", default: "'md'", description: '28, 36 or 44px high. On a touch screen each is at least 44px. A number is the size attribute of the browser, in characters.' },
    start: { type: 'ReactNode', description: 'An icon or a unit before the text.' },
    end: { type: 'ReactNode', description: 'A unit, a key or a small button after the text.' },
  },
  guidelines: {
    do: {
      type: 'Set type and autoComplete, so a phone shows the right keyboard and fills what it knows.',
      fix: 'Say in the error what is wrong and how to fix it: "Use day/month/year, for example 28/02/2026."',
    },
    dont: {
      placeholder: 'Do not use the placeholder as the label: it is gone once the person types.',
      choice: 'Do not use it for a checkbox or a radio button.',
    },
  },
  a11y: {
    description: 'The error and the hint are the description of the field, in that order.',
    focus: 'After a submit that fails, move the focus to the first invalid field, so that its error is read.',
    touch: 'On a touch screen the field is at least --os-touch (44px) high and its text at least 16px, so iOS does not zoom the page.',
  },
  examples: {
    hint: { title: 'Text input', code: '<Input label="Task title" name="title" placeholder="MCP Sync Server" hint="Keep it short." />' },
    error: { title: 'Input with error', code: '<Input label="Due date" name="due" defaultValue="31/02/2026" error="This date does not exist. Use day/month/year, for example 28/02/2026." />' },
    unit: { title: 'With a unit', code: '<Input label="Tax" name="tax" inputMode="decimal" defaultValue="10" end="%" />' },
    sizes: { title: 'Sizes', code: '<><Input size="sm" label="Small" /><Input label="Medium" /><Input size="lg" label="Large" /></>' },
  },
} satisfies ComponentDoc
