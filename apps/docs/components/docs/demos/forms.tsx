'use client'

import { Button, Checkbox, Input, Select, Textarea } from '@88os/core'
import { type FormEvent, useState } from 'react'

type Name = 'title' | 'email'
type Errors = Partial<Record<Name, string>>

/** Stands for your server. It already has a task called "MCP Sync Server". */
async function createTask(title: string): Promise<Errors> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  return title.toLowerCase() === 'mcp sync server' ? { title: 'A task with this title exists. Choose another title.' } : {}
}

function check(title: string, email: string): Errors {
  return {
    ...(!title && { title: 'Give the task a title, for example "Send the March report".' }),
    ...(!/^\S+@\S+\.\S+$/.test(email) && { email: 'Use a full address, for example lan@example.com.' }),
  }
}

export function FormDemo() {
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)
  const [created, setCreated] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving) return
    const form = event.currentTarget
    const values = new FormData(form)
    const title = String(values.get('title')).trim()

    const show = (wrong: Errors) => {
      setErrors(wrong)
      const [first] = Object.keys(wrong)
      if (first) (form.elements.namedItem(first) as HTMLInputElement).focus()
      return !!first
    }

    setCreated('')
    if (show(check(title, String(values.get('email')).trim()))) return
    setSaving(true)
    const refused = await createTask(title)
    setSaving(false)
    if (show(refused)) return
    form.reset()
    setCreated(title)
  }

  const clear = (name: Name) => setErrors(({ [name]: _, ...others }) => others)

  return (
    <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 'var(--os-space-4)', width: '100%', maxWidth: '440px' }}>
      <Input label="Title" name="title" hint='Try "MCP Sync Server" to see the server refuse it.' error={errors.title} onChange={() => clear('title')} />
      <Input label="Owner’s email" name="email" type="email" autoComplete="email" error={errors.email} onChange={() => clear('email')} />
      <Select label="Priority" name="priority" defaultValue="P2">
        <option value="P1">P1 High</option>
        <option value="P2">P2 Normal</option>
        <option value="P3">P3 Low</option>
      </Select>
      <Textarea label="Notes" name="notes" rows={3} />
      <Checkbox label="Notify the owner" name="notify" defaultChecked />
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--os-space-4)' }}>
        <Button type="submit" variant="primary" loading={saving}>{saving ? 'Creating' : 'Create task'}</Button>
        <span role="status" style={{ color: 'var(--os-muted)' }}>{created && `“${created}” is in the backlog.`}</span>
      </div>
    </form>
  )
}
