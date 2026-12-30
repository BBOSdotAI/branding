import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Dialog',
  kind: 'primitive',
  group: 'overlays',
  status: 'stable',
  delivery: 'package',
  description: 'A question before an action that is hard to undo, or a short form.',
  keywords: 'modal, popup, confirm',
  related: ['primitive/toaster', 'primitive/button'],
  props: {
    title: { type: 'ReactNode', description: 'Names the dialog for screen readers, so it is required.' },
    description: { type: 'ReactNode', description: 'A sentence under the title that says what will happen.' },
    trigger: { type: 'ReactElement', description: 'The button that opens the dialog and gets the focus back.' },
    actions: { type: 'ReactNode', description: 'The row of buttons at the bottom. Put one DialogClose in it.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the dialog is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
    open: { type: 'boolean', description: 'Controls whether the dialog is open.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Open on the first render.' },
    onOpenChange: { type: '(open: boolean, details) => void', description: 'Called when the dialog asks to open or close.' },
    initialFocus: { type: 'boolean | RefObject | function', description: 'The element that gets the focus when the dialog opens.' },
    finalFocus: { type: 'boolean | RefObject | function', description: 'The element that gets the focus when the dialog closes.' },
  },
  guidelines: {
    do: {
      say: 'Name the buttons after what happens: "Send back", not "OK".',
      close: 'Always give one button that closes without doing anything.',
    },
    dont: {
      noise: 'Do not use a dialog for news the person only reads: use a toast.',
      long: 'Do not put a long form in a dialog: give it a page.',
    },
  },
  a11y: {
    keyboard: 'Focus stays inside while it is open, Escape closes it, and focus goes back to the trigger.',
    press: 'A press outside does not close it, so nothing typed is lost.',
  },
  examples: {
    reject: {
      title: 'Ask for a reason',
      code: '<Dialog title="Reject task" description="The task goes back to In Progress." trigger={<Button>Reject</Button>} actions={<><Button variant="primary">Send back</Button><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose></>}><input aria-label="Reason" /></Dialog>',
    },
  },
} satisfies ComponentDoc
