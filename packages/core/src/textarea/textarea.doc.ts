import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Textarea',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'Several lines of text the person types. className, style and hidden go to the outer element, ref and every other prop to the textarea.',
  related: ['primitive/input', 'screen/ai-chat'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the field, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the field.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the field invalid.' },
  },
  guidelines: {
    do: {
      long: 'Use it when the answer can be more than one line, such as a reason.',
    },
    dont: {
      placeholder: 'Do not use the placeholder as the label: it is gone once the person types.',
    },
  },
  a11y: {
    description: 'The error and the hint are the description of the field, in that order.',
    touch: 'On a touch screen the text is at least 16px, so iOS does not zoom the page.',
  },
  examples: {
    reason: { title: 'Text area', code: '<Textarea label="Rejection reason" name="reason" placeholder="There is no test for a lost connection." />' },
  },
} satisfies ComponentDoc
