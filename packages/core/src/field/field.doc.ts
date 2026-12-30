import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Field',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'The label, hint and error around a control. Input, Textarea and Select have it built in. className, style and hidden go to the outer element. Its children is a function, so use it in a Client Component.',
  related: ['primitive/input', 'primitive/textarea', 'primitive/select'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the control, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the control.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the control invalid.' },
    children: { type: '(control: FieldControl) => ReactNode', description: 'Renders the control. Spread what it gets on the control.' },
    id: { type: 'string', description: 'The id of the control. Made up when left out.' },
    'aria-describedby': { type: 'string', description: 'More texts that describe the control, read after the error and the hint.' },
    'aria-invalid': { type: "boolean | 'grammar' | 'spelling'", description: 'Marks the control invalid when the message is somewhere else.' },
  },
  guidelines: {
    do: {
      ownControl: 'Use it for a control the package does not have, such as a colour input.',
      placeFix: 'Say in the error what is wrong and how to fix it.',
    },
    dont: {
      wrapTwice: 'Do not wrap Input, Textarea or Select in it: they have a label of their own.',
    },
  },
  a11y: {
    spread: 'The control is named and described only when it gets id, aria-describedby and aria-invalid.',
    focus: 'An error is read when its control gets the focus. After a submit that fails, move the focus to the first invalid control.',
  },
  examples: {
    colour: { title: 'A control of your own', code: '<Field label="Project colour" hint="Shown on the board.">{(control) => <input type="color" {...control} />}</Field>' },
  },
} satisfies ComponentDoc
