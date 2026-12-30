import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Menu',
  kind: 'primitive',
  group: 'overlays',
  status: 'experimental',
  delivery: 'package',
  description: 'A list of actions that opens from a button.',
  keywords: 'dropdown, actions',
  whenToUse: ['Three or more actions on one thing, when the most used one already has its own button.'],
  whenNotToUse: ['To choose a value in a form: use a Select.', 'For fields or longer text: use a Popover.', 'For one or two actions: show the buttons.'],
  related: ['primitive/button', 'primitive/popover', 'primitive/command-palette'],
  props: {
    trigger: { type: 'ReactElement', description: 'The button that opens the menu, names it and gets the focus back.' },
    groups: { type: '{ label?, items: { id, label, icon?, danger?, disabled?, href?, render? }[] }[]', description: 'The actions, with a line between the groups. Each id is used once. An item with href is a link, and render takes the link of a router.' },
    onSelect: { type: '(id: string) => void', description: 'Runs an action, by its id. A link does not call it.' },
    side: { type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", description: 'Where it opens. It takes the other side when there is no room.' },
    align: { type: "'start' | 'center' | 'end'", default: "'start'", description: 'Which edge of the trigger it lines up with.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the menu is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
    open: { type: 'boolean', description: 'Controls whether the menu is open.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Open on the first render.' },
    onOpenChange: { type: '(open: boolean, details) => void', description: 'Called when the menu asks to open or close.' },
  },
  guidelines: {
    do: {
      verbs: 'Name an action after what it does: "Run again".',
      last: 'Put what cannot be undone in a group of its own at the end, and ask again in a Dialog.',
    },
    dont: {
      hide: 'Do not hide the main action of a page in a menu.',
      reason: 'Do not disable an action without saying why somewhere on the page.',
    },
  },
  a11y: {
    keyboard: 'Enter or an arrow key opens it, the arrow keys, Home, End and the first letter move, Enter runs, and Escape closes it. The focus goes back to the trigger.',
    held: 'A key that is still held after it opened the menu runs nothing.',
    touch: 'On a touch screen a row is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    run: {
      title: 'What can be done with a run',
      code: "<Menu trigger={<Button>Actions</Button>} groups={[{ items: [{ id: 'open', label: 'Open run', href: '#run' }, { id: 'copy', label: 'Copy link' }, { id: 'retry', label: 'Run again', disabled: true }] }, { items: [{ id: 'delete', label: 'Delete run', danger: true }] }]} onSelect={(id) => console.log(id)} />",
    },
    groups: {
      title: 'Groups with a name',
      code: "<Menu trigger={<Button iconOnly aria-label=\"More actions\">⋯</Button>} groups={[{ label: 'Send to', items: [{ id: 'telegram', label: 'Telegram' }, { id: 'email', label: 'Email' }] }, { label: 'Export', items: [{ id: 'csv', label: 'CSV file' }] }]} onSelect={(id) => console.log(id)} />",
    },
  },
  playground: { code: "<Menu side=\"bottom\" align=\"start\" trigger={<Button>Actions</Button>} groups={[{ items: [{ id: 'copy', label: 'Copy link' }, { id: 'delete', label: 'Delete run', danger: true }] }]} />", props: ['side', 'align'] },
} satisfies ComponentDoc
