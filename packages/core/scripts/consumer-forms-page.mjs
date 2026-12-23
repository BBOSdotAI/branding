// The form pages of the consumer app, and beside each field the same one in the old kit.
const message = (name, kind, text) => `<p class="os-${kind}" id="${name}-${kind}">${text}</p>`

/** The markup of kit/components/forms.html. */
const old = (name, label, control, { error, hint } = {}) => {
  const describedBy = [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(' ')
  const tag = control.replace('>', ` class="os-input" id="${name}" data-case="${name}"${error ? ' aria-invalid="true"' : ''}${describedBy ? ` aria-describedby="${describedBy}"` : ''}>`)
  return `<div class="os-field"><label class="os-label" for="${name}">${label}</label>${tag}${error ? message(name, 'error', error) : ''}${hint ? message(name, 'hint', hint) : ''}</div>`
}

const DUE = 'This date does not exist. Use day/month/year, for example 28/02/2026.'
const OPTIONS = '<option>P0 Critical</option><option>P1 High</option><option>P2 Normal</option>'

/** name → [the component, the same field in the old kit]. */
export const FIELDS = {
  title: [
    '<Input label="Task title" placeholder="MCP Sync Server" hint="Keep it short." data-case="title" />',
    old('title', 'Task title', '<input placeholder="MCP Sync Server">', { hint: 'Keep it short.' }),
  ],
  due: [
    `<Input label="Due date" defaultValue="31/02/2026" error="${DUE}" data-case="due" />`,
    old('due', 'Due date', '<input value="31/02/2026">', { error: DUE }),
  ],
  address: [
    '<Input label="Address" defaultValue="88OS Core" error="Use only lowercase letters." hint="Old links stop working." data-case="address" />',
    old('address', 'Address', '<input value="88OS Core">', { error: 'Use only lowercase letters.', hint: 'Old links stop working.' }),
  ],
  off: [
    '<Input label="Workspace" defaultValue="88os-core" disabled data-case="off" />',
    old('off', 'Workspace', '<input value="88os-core" disabled>'),
  ],
  'off-invalid': [
    '<Input label="Zone" disabled error="Not set." data-case="off-invalid" />',
    old('off-invalid', 'Zone', '<input disabled>', { error: 'Not set.' }),
  ],
  spelled: [
    '<Input label="Note" aria-invalid="false" data-case="spelled" />',
    old('spelled', 'Note', '<input aria-invalid="false">'),
  ],
  priority: [
    `<Select label="Priority" defaultValue="P2 Normal" data-case="priority">${OPTIONS}</Select>`,
    old('priority', 'Priority', `<select>${OPTIONS.replace('>P2', ' selected>P2')}</select>`),
  ],
  'priority-off': [
    `<Select label="Owner" disabled error="Choose one." data-case="priority-off">${OPTIONS}</Select>`,
    old('priority-off', 'Owner', `<select disabled>${OPTIONS}</select>`, { error: 'Choose one.' }),
  ],
  reason: [
    '<Textarea label="Rejection reason" placeholder="There is no test for a lost connection." data-case="reason" />',
    old('reason', 'Rejection reason', '<textarea placeholder="There is no test for a lost connection."></textarea>'),
  ],
  'reason-invalid': [
    '<Textarea label="Reply" error="Write a reply." data-case="reason-invalid" />',
    old('reason-invalid', 'Reply', '<textarea></textarea>', { error: 'Write a reply.' }),
  ],
}

const NOTIFY = 'Notify the owner on Telegram'
const LONG = 'Remind the owner one day before the due date, and tell the admins when a task has waited for review for more than two days'
// flex: none is the one change made on purpose: the kit squeezes the box beside a long text on a narrow screen.
const oldCheck = (type, attributes, label) => `<label class="os-check"><input type="${type}" style="flex: none" ${attributes}><span>${label}</span></label>`
const oldGroup = (legend, attributes, inside) => `<fieldset class="os-fieldset"${attributes}><legend class="os-label">${legend}</legend>${inside}</fieldset>`

/** The "Checkbox and radio" example of kit/components/forms.html, with disabled and long cases, in a grid as os-stack is. */
export const CHOICES = [
  `<Checkbox label="${NOTIFY}" name="notify" defaultChecked />
      <Checkbox label="Locked" disabled />
      <Checkbox label="${LONG}" />
      <Fieldset legend="Show tasks"><Radio label="My tasks" name="scope" value="mine" defaultChecked /><Radio label="Whole team" name="scope" value="team" /><Radio label="Archived" name="scope" value="old" disabled /></Fieldset>
      <Fieldset legend="Notifications" disabled><Checkbox label="Due tomorrow" defaultChecked /><Checkbox label="Ready for review" /></Fieldset>`,
  oldCheck('checkbox', 'name="notify" checked', NOTIFY)
    + oldCheck('checkbox', 'disabled', 'Locked')
    + oldCheck('checkbox', '', LONG)
    + oldGroup('Show tasks', '', oldCheck('radio', 'name="scope" value="mine" checked', 'My tasks') + oldCheck('radio', 'name="scope" value="team"', 'Whole team') + oldCheck('radio', 'name="scope" value="old" disabled', 'Archived'))
    + oldGroup('Notifications', ' disabled', oldCheck('checkbox', 'checked', 'Due tomorrow') + oldCheck('checkbox', '', 'Ready for review')),
]

// A Server Component. The function child of Field cannot cross to the client, so it has a file of its own.
export const COLOUR_FIELD = `'use client'
import { Field } from '@88os/core'
export const ColourField = () => <Field label="Project colour" hint="Shown on the board.">{(control) => <input type="color" {...control} />}</Field>`

export const FORMS_PAGE = `import { Checkbox, Fieldset, Input, Radio, Select, Textarea } from '@88os/core'
import { ColourField } from './colour-field'
export default function Page() {
  return <main>
      ${Object.values(FIELDS).map(([component]) => component).join('\n      ')}
      <ColourField />
      <div data-choices style={{ display: 'grid' }}>
      ${CHOICES[0]}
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
