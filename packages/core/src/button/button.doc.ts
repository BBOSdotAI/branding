import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Button',
  kind: 'primitive',
  group: 'actions',
  status: 'stable',
  delivery: 'package',
  description: 'An action the person can take.',
  related: ['primitive/button-group', 'primitive/button-link', 'primitive/dialog'],
  props: {
    variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-solid'", default: "'secondary'", description: 'How much the action stands out. Danger is for what cannot be undone, danger-solid for the last yes to it, as in a dialog.' },
    size: { type: "'sm' | 'md' | 'lg'", default: "'md'", description: '28, 36 or 44px high. On a touch screen each is at least 44px.' },
    loading: { type: 'boolean', default: 'false', description: 'Shows a mark that moves and ignores clicks. The button keeps the focus.' },
    done: { type: 'boolean', default: 'false', description: 'Shows a tick, which the mark of loading turns into. The button can still be pressed.' },
    shortcut: { type: 'string', description: 'The key that does the same, such as "N". It is only shown: your page listens for it. Not shown on a touch screen.' },
    iconOnly: { type: 'boolean', default: 'false', description: 'A round button with only an icon. It needs aria-label.' },
    'aria-label': { type: 'string', description: 'The name of the button when it has no text.' },
  },
  guidelines: {
    do: {
      onePrimary: 'Use one primary button per screen area.',
      change: 'Change the words with the state: "Save", "Saving", "Saved".',
      verb: 'Start the label with a verb in sentence case: "Create task".',
    },
    dont: {
      navigate: 'Do not use a button to go to another page: use a link.',
      secondClick: 'Do not disable a button while a request runs: use loading.',
      tick: 'Do not leave done on. Take it away after about two seconds.',
    },
  },
  a11y: {
    shortcut: 'A screen reader does not say the shortcut. Name it with aria-keyshortcuts, such as "Control+K".',
    name: 'Every button has a name: its text, or aria-label on an icon button.',
    touch: 'On a touch screen the button is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    variants: { title: 'Button styles', code: '<><Button variant="primary">Create task</Button><Button>View details</Button><Button variant="outline">Share</Button><Button variant="ghost">Cancel</Button><Button variant="danger">Delete</Button><Button variant="danger-solid">Delete for good</Button></>' },
    sizes: { title: 'Sizes', code: '<><Button size="sm">Small</Button><Button>Medium</Button><Button size="lg">Large</Button></>' },
    loading: { title: 'While a request runs, and after it', code: '<><Button variant="primary" loading>Saving</Button><Button variant="primary" done>Saved</Button></>' },
    shortcut: { title: 'With its key', code: '<Button shortcut="N">New task</Button>' },
    icon: { title: 'Icon only', code: '<Button iconOnly aria-label="Close">×</Button>' },
  },
  playground: { code: '<Button variant="primary">Create task</Button>', props: ['variant', 'size', 'loading', 'done'] },
} satisfies ComponentDoc
