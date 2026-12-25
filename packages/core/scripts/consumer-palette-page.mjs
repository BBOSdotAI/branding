// The /palette page of the consumer app: the command palette.
const GROUPS = [
  { label: 'Actions', items: [{ id: 'create', label: 'Create task', shortcut: 'C' }, { id: 'assign', label: 'Assign to me', shortcut: 'I' }, { id: 'doi', label: 'Đổi người làm' }] },
  { label: 'Tasks', items: [{ id: 'sync', label: 'MCP Sync Server', detail: 'TASK-031' }, { id: 'erd', label: 'Database ERD', detail: 'TASK-027' }] },
]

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
