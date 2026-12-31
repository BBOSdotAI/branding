// The /controls page of the consumer app: the switch, the avatar and what opens beside a button.
export const HINT = 'The agent keeps its place in the queue.'

export const CONTROLS_FILES = {
  'app/controls/run-menu.tsx': `'use client'
import { Button, Menu } from '@88os/core'
import { useState } from 'react'
export function RunMenu() {
  const [done, setDone] = useState<string[]>([])
  return <>
    <Menu trigger={<Button>Actions</Button>} onSelect={(id) => setDone((now) => [...now, id])} groups={[
      { label: 'This run', items: [{ id: 'again', label: 'Run again' }, { id: 'pause', label: 'Pause', disabled: true }, { id: 'forms', label: 'Open the form', href: '/forms' }] },
      { items: [{ id: 'delete', label: 'Delete run', danger: true }] },
    ]} />
    <output data-case="done">{done.join(' ')}</output>
  </>
}`,
  'app/press/page.tsx': `'use client'
import { Button, Checkbox, Input, Radio } from '@88os/core'
import { useState } from 'react'
export default function Page() {
  const [error, setError] = useState('')
  return <main>
    <Input label="Address" name="address" error={error} />
    <Input label="Owner" name="owner" error="Choose one." />
    <Button variant="primary" onClick={() => setError('Only lowercase letters.')}>Save</Button>
    <Button disabled>Wait</Button>
    <Checkbox label="All" name="all" ref={(box) => { if (box) box.indeterminate = true }} />
    <Checkbox label="One" name="one" /><Checkbox label="Two" name="two" defaultChecked /><Checkbox label="Three" name="three" disabled defaultChecked />
    <Radio label="Low" name="level" value="low" /><Radio label="High" name="level" value="high" />
  </main>
}`,
  // A Server Component.
  'app/controls/page.tsx': `import { Avatar, Button, Checkbox, Popover, PopoverClose, Switch, Tooltip } from '@88os/core'
import { RunMenu } from './run-menu'
export default function Page() {
  return <main>
      <form>
        <Switch label="Notify the owner on Telegram" name="notify" defaultChecked />
        <Switch label="Pause new runs" name="pause" />
        <Switch label="Keep a log" name="log" disabled defaultChecked />
      </form>
      <Avatar name="Lan Tran" size="small" /><Avatar name="Publish Agent" kind="agent" /><Avatar name="Lan Tran" size="large" />
      <Tooltip text="${HINT}" trigger={<Button>Pause</Button>} />
      <Popover title="Show runs" description="Only on this page." trigger={<Button>Filter</Button>}>
        <Checkbox label="Failed" /><PopoverClose render={<Button />}>Done</PopoverClose>
      </Popover>
      <RunMenu />
      <p data-case="outside">Outside</p>
  </main>
}`,
}
