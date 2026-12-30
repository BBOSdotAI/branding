import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Switch',
  kind: 'primitive',
  group: 'forms',
  status: 'experimental',
  delivery: 'package',
  description: 'Turns one setting on or off, and the change counts at once. className, style and hidden go to the label around it, ref and every other prop to the input.',
  keywords: 'toggle, on off',
  whenToUse: ['A setting that works as soon as it is turned, such as pausing an agent.'],
  whenNotToUse: ['In a form with a save button: use a Checkbox.', 'To choose one of a few: use Radio.'],
  related: ['primitive/checkbox', 'primitive/radio'],
  props: {
    label: { type: 'ReactNode', description: 'The text beside the switch. It is its name, and a press on it turns the switch.' },
  },
  guidelines: {
    do: {
      name: 'Name the thing that is on: "Notify the owner". The text stays the same in both positions.',
      failed: 'When the server refuses the change, turn the switch back and say why.',
    },
    dont: {
      save: 'Do not ask the person to save after they turned it.',
    },
  },
  a11y: {
    role: 'A native checkbox with the switch role: Space turns it, and a screen reader says on or off.',
    state: 'The place of the thumb shows the state, so it does not depend on colour.',
    touch: 'On a touch screen the row is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    settings: { title: 'On and off', code: '<div style={{ display: \'grid\' }}><Switch label="Notify the owner on Telegram" defaultChecked /><Switch label="Pause new runs" /></div>' },
    disabled: { title: 'Cannot be changed', code: '<Switch label="Keep a log of every run" defaultChecked disabled />' },
  },
} satisfies ComponentDoc
