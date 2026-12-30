import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Popover',
  kind: 'primitive',
  group: 'overlays',
  status: 'experimental',
  delivery: 'package',
  description: 'A small panel beside the button that opens it, for a few controls or details. The page behind stays in use.',
  keywords: 'popup, dropdown, filter',
  whenToUse: ['A few filters or settings that count at once.', 'Details that most people do not need.'],
  whenNotToUse: ['For a question that must be answered, or text that must not be lost: use a Dialog.', 'For a list of actions: use a Menu.', 'For a few words only: use a Tooltip.'],
  related: ['primitive/dialog', 'primitive/menu', 'primitive/tooltip'],
  props: {
    title: { type: 'ReactNode', description: 'Names the popover for screen readers, so it is required.' },
    description: { type: 'ReactNode', description: 'A sentence under the title.' },
    trigger: { type: 'ReactElement', description: 'The button that opens it and gets the focus back.' },
    side: { type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", description: 'Where it opens. It takes the other side when there is no room.' },
    align: { type: "'start' | 'center' | 'end'", default: "'start'", description: 'Which edge of the trigger it lines up with.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the popover is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
    open: { type: 'boolean', description: 'Controls whether the popover is open.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Open on the first render.' },
    onOpenChange: { type: '(open: boolean, details) => void', description: 'Called when the popover asks to open or close.' },
    initialFocus: { type: 'boolean | RefObject | function', description: 'The element that gets the focus when it opens.' },
    finalFocus: { type: 'boolean | RefObject | function', description: 'The element that gets the focus when it closes.' },
  },
  guidelines: {
    do: {
      close: 'Put a PopoverClose in one that covers most of a phone screen.',
    },
    dont: {
      form: 'Do not put a form with a send button in it: a press outside closes it, and what was typed is gone.',
    },
  },
  a11y: {
    keyboard: 'The focus moves to the first control inside, Escape closes it, and the focus goes back to the trigger.',
    expanded: 'The trigger says whether it is open.',
  },
  examples: {
    filter: {
      title: 'A few filters',
      code: '<Popover title="Show runs" trigger={<Button>Filter</Button>}><Checkbox label="Failed" defaultChecked /><Checkbox label="Waiting for approval" defaultChecked /><Checkbox label="Done" /></Popover>',
    },
    details: {
      title: 'Details with a close button',
      code: '<Popover title="Where this number comes from" description="Runs that finished between Monday and Sunday, in the time zone of the workspace." trigger={<Button variant="ghost">About this number</Button>}><PopoverClose render={<Button />}>Close</PopoverClose></Popover>',
    },
  },
  playground: { code: '<Popover side="bottom" align="start" title="Show runs" trigger={<Button>Filter</Button>}><Checkbox label="Failed" defaultChecked /></Popover>', props: ['side', 'align'] },
} satisfies ComponentDoc
