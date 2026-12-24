// The /palette page of the consumer app: the command palette example of the old kit.
const GROUPS = [
  { label: 'Actions', items: [{ id: 'create', label: 'Create task', shortcut: 'C' }, { id: 'assign', label: 'Assign to me', shortcut: 'I' }, { id: 'doi', label: 'Đổi người làm' }] },
  { label: 'Tasks', items: [{ id: 'sync', label: 'MCP Sync Server', detail: 'TASK-031' }, { id: 'erd', label: 'Database ERD', detail: 'TASK-027' }] },
]

/** The markup of kit/components/overlays.html, with one Vietnamese command more. */
export const OLD_PALETTE = `<div class="os-command" style="width: min(640px, calc(100vw - 32px))">
  <div class="os-command-search"><svg class="os-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
    <input role="combobox" aria-label="Commands" placeholder="Search commands"><kbd class="os-kbd">Esc</kbd></div>
  <div role="listbox" aria-label="Commands">${GROUPS.map((group, index) => `<div role="group" aria-label="${group.label}"><p class="os-eyebrow" aria-hidden="true">${group.label}</p>${group.items.map((item, position) =>
    `<div role="option" aria-selected="${!index && !position}">${item.label}${item.detail ? ` <span class="os-mono">${item.detail}</span>` : ''}${item.shortcut ? ` <kbd class="os-kbd">${item.shortcut}</kbd>` : ''}</div>`).join('')}</div>`).join('')}</div></div>`

const TEXT = ['font-family', 'font-size', 'font-weight', 'line-height', 'color', 'text-transform', 'letter-spacing']
export const SURFACE = [...TEXT, 'border-top', 'border-bottom', 'border-top-left-radius', 'background-color', 'padding-top', 'padding-left', 'min-height', 'column-gap']
// Here and in the old kit, inside the palette.
export const PARTS = [[':scope', ':scope'], [':scope > div:first-child', '.os-command-search'], ['[role="combobox"]', 'input'], ['svg', 'svg'], ['[role="listbox"]', '[role="listbox"]'],
  ['[role="group"] > div:first-child', '.os-eyebrow'], ['[role="option"]', '[role="option"]'], ['[role="option"] > kbd', '.os-kbd:not(.os-command-search *)'], ['[role="option"] > span + span', '.os-mono']]

// onSelect is a function, so the page that uses the palette is a client one.
export const PALETTE_FILES = {
  'app/palette/page.tsx': `'use client'
import { Button, CommandPalette, Dialog, DialogClose } from '@88os/core'
import { useRef, useState } from 'react'
export default function Page() {
  const [runs, setRuns] = useState<string[]>([])
  const [assign, setAssign] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const run = (id: string) => {
    // What a command finds when it runs.
    document.body.dataset.atRun = \`\${!!document.querySelector('[role="dialog"]')} \${document.activeElement?.getAttribute('aria-label')}\`
    setRuns((all) => [...all, id])
    if (id === 'assign') setAssign(true)
    if (id === 'sync') field.current?.focus()
  }
  return <main>
      <input ref={field} aria-label="Title" />
      <output>{runs.join(' ')}</output>
      <CommandPalette trigger={<Button>Search</Button>} groups={${JSON.stringify(GROUPS)}} onSelect={run} />
      <Dialog title="Assign" open={assign} onOpenChange={setAssign}
        actions={<><Button variant="primary" onClick={() => setRuns((all) => [...all, 'confirmed'])}>Confirm</Button><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose></>} />
  </main>
}`,
}
