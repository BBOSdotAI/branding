

const DUE = 'This date does not exist. Use day/month/year, for example 28/02/2026.'
const OPTIONS = '<option>P0 Critical</option><option>P1 High</option><option>P2 Normal</option>'

const FIELDS = [
  '<Input label="Task title" placeholder="MCP Sync Server" hint="Keep it short." data-case="title" />',
  `<Input label="Due date" defaultValue="31/02/2026" error="${DUE}" data-case="due" />`,
  '<Input label="Address" defaultValue="88OS Core" error="Use only lowercase letters." hint="Old links stop working." data-case="address" />',
  '<Input label="Workspace" defaultValue="88os-core" disabled data-case="off" />',
  '<Input label="Zone" disabled error="Not set." data-case="off-invalid" />',
  '<Input label="Note" aria-invalid="false" data-case="spelled" />',
  `<Select label="Priority" defaultValue="P2 Normal" data-case="priority">${OPTIONS}</Select>`,
  `<Select label="Owner" disabled error="Choose one." data-case="priority-off">${OPTIONS}</Select>`,
  '<Textarea label="Rejection reason" placeholder="There is no test for a lost connection." data-case="reason" />',
  '<Textarea label="Reply" error="Write a reply." data-case="reason-invalid" />',
]

const NOTIFY = 'Notify the owner on Telegram'
const LONG = 'Remind the owner one day before the due date, and tell the admins when a task has waited for review for more than two days'

const CHOICES = `<Checkbox label="${NOTIFY}" name="notify" defaultChecked />
      <Checkbox label="Locked" disabled />
      <Checkbox label="${LONG}" />
      <Fieldset legend="Show tasks"><Radio label="My tasks" name="scope" value="mine" defaultChecked /><Radio label="Whole team" name="scope" value="team" /><Radio label="Archived" name="scope" value="old" disabled /></Fieldset>
      <Fieldset legend="Notifications" disabled><Checkbox label="Due tomorrow" defaultChecked /><Checkbox label="Ready for review" /></Fieldset>`

// A Server Component. The function child of Field cannot cross to the client, so it has a file of its own.
export const COLOUR_FIELD = `'use client'
import { Field } from '@88os/core'
export const ColourField = () => <Field label="Project colour" hint="Shown on the board.">{(control) => <input type="color" {...control} />}</Field>`

export const FORMS_PAGE = `import { Checkbox, Fieldset, Input, Radio, Select, Textarea } from '@88os/core'
import { ColourField } from './colour-field'
export default function Page() {
  return <main>
      ${FIELDS.join('\n      ')}
      <ColourField />
      <div data-choices style={{ display: 'grid' }}>
      ${CHOICES}
      </div>
  </main>
}`

// A layout that stays and a dynamic page reached from it: the server renders that page on its own, and starts its ids again.
export const NAV_FILES = {
  'app/nav/layout.tsx': `import Link from 'next/link'
import type { ReactNode } from 'react'
import { Input } from '@88os/core'
export default function Layout({ children }: { children: ReactNode }) { return <><Input label="Search" hint="All tasks." /><Link href="/nav/new">New task</Link>{children}</> }`,
  'app/nav/page.tsx': 'export default function Page() { return <p>No task yet.</p> }',
  'app/nav/new/page.tsx': `import { Input } from '@88os/core'
export const dynamic = 'force-dynamic'
export default function Page() { return <Input label="Task title" hint="Keep it short." /> }`,
}
