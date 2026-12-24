// The /overlays page of the consumer app: the tabs and toast examples of the old kit.
const LABELS = ['Board', 'List', 'Timeline', 'Customer onboarding pipeline']
export const TITLE = 'Task created'
export const TEXT = 'TASK-043 is in Backlog.'

/** The markup of kit/components/navigation.html, with one long name more so that a narrow row has to scroll. */
export const OLD_TABS = `<div class="os-tabs" role="tablist" aria-label="Task views" data-case="tabs">${LABELS.map((label, index) =>
  `<button class="os-tab" type="button" role="tab" aria-selected="${!index}"${index ? ' tabindex="-1"' : ''}>${label}</button>`).join('')}</div>`

/** The markup of kit/components/overlays.html. */
export const OLD_TOAST = `<div role="status"><div class="os-toast" popover="manual"><p><strong>${TITLE}</strong></p><p class="os-muted os-text-ui">${TEXT}</p>
  <button class="os-btn os-btn-ghost" type="button">Dismiss</button></div></div>`

// The page is a Server Component. Only the button that calls toast() is a client one, and it takes it from the
// whole package while Toaster comes from its own path: the two must share one manager.
export const OVERLAY_FILES = {
  'app/overlays/toast-button.tsx': `'use client'
import { Button, toast } from '@88os/core'
export function ToastButton() { return <Button onClick={() => toast({ title: '${TITLE}', description: '${TEXT}' })}>Save</Button> }`,
  'app/overlays/page.tsx': `import { Button, Dialog, DialogClose, Tabs } from '@88os/core'
import { Toaster } from '@88os/core/toaster'
import { ToastButton } from './toast-button'
export default function Page() {
  return <><Toaster /><main>
      <Tabs data-case="tabs" label="Task views" tabs={[${LABELS.map((label, index) => `{ value: '${index}', label: '${label}', content: 'Panel of ${label}' }`).join(', ')}]} />
      <ToastButton />
      <Dialog title="Reject task" trigger={<Button>Reject</Button>} actions={<DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>}><ToastButton /></Dialog>
  </main></>
}`,
}
