import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Toaster',
  kind: 'primitive',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'Says that something has just finished. Put <Toaster /> on the page once, then call toast({ title, description }) from client code.',
  keywords: 'notification, snackbar, alert, toast',
  related: ['primitive/dialog'],
  props: {
    dismissLabel: { type: 'string', default: "'Dismiss'", description: 'Your own words on the button that closes a toast.' },
    label: { type: 'string', default: "'Notifications'", description: 'Your own word that names the region of the toasts.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the toasts are added, for a theme on a part of the page. Pass the ref, not ref.current.' },
  },
  guidelines: {
    do: { first: 'Put the Toaster in the layout, before the page: a toast added before it is on the page is lost.' },
    dont: {
      errors: 'Do not use a toast for an error that needs action: it goes away by itself.',
      twice: 'Do not put two Toasters on a page: each toast would show twice.',
    },
  },
  a11y: {
    announced: 'A toast is read politely, without taking the focus.',
    keyboard: 'F6 goes to the toasts, Tab reaches the Dismiss button, and Escape closes the toast with the focus.',
    time: 'It goes after 5 seconds, but not while the pointer or the focus is on it. At most 3 show at once.',
  },
  examples: {
    saved: {
      title: 'After a save',
      code: '<><Toaster /><Button onClick={() => toast({ title: \'Task created\', description: \'TASK-043 is in Backlog.\' })}>Create task</Button></>',
    },
  },
} satisfies ComponentDoc
