import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Tooltip',
  kind: 'primitive',
  group: 'overlays',
  status: 'experimental',
  delivery: 'package',
  description: 'A few extra words beside a control, shown when the pointer rests on it or the keyboard reaches it.',
  keywords: 'hint, help',
  whenToUse: ['A short hint that people can do without, such as what an icon button does.'],
  whenNotToUse: ['For what the person must know: write it on the page.', 'For links, buttons or fields: use a Popover.'],
  related: ['primitive/popover', 'primitive/button'],
  props: {
    text: { type: 'string', description: 'A few words that add to the trigger. Nobody on a touch screen sees them.' },
    trigger: { type: 'ReactElement', description: 'The element that has the focus, such as a Button.' },
    side: { type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Where it opens. It takes the other side when there is no room.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the tooltip is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
    open: { type: 'boolean', description: 'Controls whether the tooltip is open.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Open on the first render.' },
    onOpenChange: { type: '(open: boolean, details) => void', description: 'Called when the tooltip asks to open or close.' },
  },
  guidelines: {
    do: {
      name: 'Give an icon button its aria-label too: the tooltip describes, it does not name.',
      short: 'Keep it to one sentence.',
    },
    dont: {
      disabled: 'Do not put it on a disabled button, which gets no focus: write the reason on the page.',
      repeat: 'Do not repeat the text of the button.',
    },
  },
  a11y: {
    description: 'The text describes the trigger at any time, so a screen reader reads it without waiting for the tooltip.',
    keyboard: 'It shows when the keyboard reaches the trigger, and Escape hides it. The focus stays on the trigger.',
    pointer: 'The pointer can move onto the text without closing it.',
  },
  examples: {
    icon: { title: 'On an icon button', code: '<Tooltip text="Stops after the current step" trigger={<Button iconOnly aria-label="Stop run">×</Button>} />' },
    open: { title: 'Open, under the button', code: '<div style={{ paddingBottom: 48 }}><Tooltip defaultOpen side="bottom" text="The agent keeps its place in the queue." trigger={<Button>Pause</Button>} /></div>' },
  },
  playground: { code: '<Tooltip side="top" text="Stops after the current step" trigger={<Button>Pause run</Button>} />', props: ['side'] },
} satisfies ComponentDoc
