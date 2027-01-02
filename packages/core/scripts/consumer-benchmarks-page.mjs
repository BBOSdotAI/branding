// The /benchmarks page of the consumer app: what Button, Input, Select and Dialog can do beyond the other pages, and ButtonGroup.
const MODELS = `[{ label: 'Everyday', options: [{ value: 'fast', label: 'Fast', description: 'Short answers', meta: '8k' }, { value: 'balanced', label: 'Balanced', description: 'Most tasks', meta: '32k' }] }, { label: 'Long work', options: [{ value: 'deep', label: 'Deep', description: 'Plans and long files', meta: '128k' }, { value: 'private', label: 'Deep, private', disabled: true }, { value: 'night', label: 'Overnight' }] }]`

export const BENCHMARK_FILES = {
  'app/benchmarks/save.tsx': `'use client'
import { Button, Input } from '@88os/core'
import { useState } from 'react'
export function Save() {
  const [state, setState] = useState<'rest' | 'loading' | 'done'>('rest')
  const next = { rest: 'loading', loading: 'done', done: 'rest' } as const
  return <>
    <Button variant="primary" data-case="save" loading={state === 'loading'} done={state === 'done'}>Save changes</Button>
    <Button variant="ghost" onClick={() => setState(next[state])}>Next state</Button>
    <Input label="Address" name="address" start="88os.ai/" defaultValue="task-os" status={state === 'loading' ? 'checking' : state === 'done' ? 'valid' : undefined} />
  </>
}`,
  // A Server Component.
  'app/benchmarks/page.tsx': `import { Button, ButtonGroup, ButtonLink, Dialog, DialogClose, Input, Menu, Select } from '@88os/core'
import { Save } from './save'
const down = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: 16, padding: 16, maxWidth: 480 }}>
      <Save />
      <div><Button variant="danger-solid" data-case="solid">Delete</Button><Button variant="danger-solid" disabled>Gone</Button><ButtonLink variant="danger-solid" href="#top">Go</ButtonLink><Button shortcut="N">New task</Button></div>
      <div><Button loading>Saving</Button><Button done>Saved</Button><Button variant="danger" done>Deleted</Button><Button variant="danger-solid" loading>Deleting</Button><Button iconOnly loading aria-label="Find">{down}</Button></div>
      <div style={{ display: 'grid', width: '100%' }}><ButtonGroup label="Files"><Button>Copy</Button><Button>Move</Button><Button>Archive</Button></ButtonGroup></div>
      <ButtonGroup label="Merge" variant="primary"><Button>Squash and merge</Button><Menu trigger={<Button iconOnly aria-label="Other ways">{down}</Button>} align="end" groups={[{ items: [{ id: 'rebase', label: 'Rebase' }, { id: 'merge', label: 'Merge commit' }] }]} /></ButtonGroup>
      <ButtonGroup label="Small" size="sm"><Button>Undo</Button><Button disabled>Redo</Button><Button loading>Sync</Button></ButtonGroup>
      <form style={{ display: 'grid', gap: 16, width: '100%' }}>
        <Input label="Find" name="find" type="search" clearable defaultValue="quarterly report" />
        <Input label="Empty" name="empty" clearable placeholder="Type" />
        <Input label="Locked" name="locked" clearable readOnly defaultValue="Only an admin" />
        <Input label="Taken" name="taken" status="valid" error="Someone has this name." defaultValue="ops" />
        <Select label="Model" name="model" defaultValue="balanced" options={${MODELS}} />
        <Select label="Priority" name="priority" size="sm" error="Choose one." options={[{ value: 'p0', label: 'Critical', meta: 'P0' }, { value: 'p1', label: 'High', meta: 'P1' }]} />
        <Select label="Off" name="off" disabled options={[]} />
      </form>
      <Dialog meta="AGT-04" title="Delete Publish Agent?" description="It cannot be brought back." hints={[{ keys: 'Esc', label: 'Close' }]} trigger={<Button>Ask</Button>}
        actions={<><DialogClose render={<Button variant="ghost" />}>Keep it</DialogClose><Button variant="danger-solid">Delete agent</Button></>}><p style={{ height: 1200, margin: 0 }}>Long</p></Dialog>
  </div></main>
}`,
}
