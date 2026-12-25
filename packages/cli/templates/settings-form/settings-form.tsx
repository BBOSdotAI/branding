'use client'

import { Button, ButtonLink, Checkbox, Dialog, DialogClose, Fieldset, Input, Logo, Radio, Select, TopBar } from '@88os/core'
import { type FormEvent, useEffect, useId, useRef, useState } from 'react'
import './settings-form.css'

const english = {
  breadcrumb: 'Breadcrumb',
  crumb: 'Settings',
  title: 'Workspace settings',
  exampleData: 'Example data',
  workspace: 'Workspace',
  workspaceAbout: 'The name and address that the whole team sees.',
  name: 'Workspace name',
  nameError: 'Enter a workspace name of up to 40 characters.',
  address: 'Address',
  addressError: 'Use only lowercase letters a to z, numbers and hyphens, for example 88os-core.',
  addressHint: 'Old links stop working when you change the address.',
  zone: 'Time zone',
  notifications: 'Notifications',
  notificationsAbout: 'The Telegram bot sends messages to owners and admins.',
  notifyDue: 'Remind the owner one day before the due date',
  notifyReview: 'Tell admins when a task is ready for review',
  report: 'Weekly report email',
  reportError: 'This email is not valid. Use the format name@company.com.',
  reportHint: 'Leave it empty if you do not need the weekly report.',
  agents: 'Agents',
  agentsAbout: 'What an agent must ask about before it acts.',
  approval: 'Approval required for',
  approvalOutside: 'Every action outside 88OS',
  approvalCritical: 'Payments and deletes only',
  noChanges: 'No changes',
  unsaved: 'Unsaved changes',
  saved: 'Changes saved',
  discard: 'Discard',
  save: 'Save changes',
  saving: 'Saving',
  refused: 'Could not save the changes. Check your connection and try again.',
  offline: 'Could not reach the server. Your changes are still here.',
  danger: 'Danger area',
  dangerAbout: 'This cannot be undone.',
  deleteAbout: 'Deleting the workspace deletes every task, every file and the run history of the agents.',
  delete: 'Delete workspace',
  confirmBefore: 'Every task, file and run history will be lost. Type',
  confirmAfter: 'to confirm.',
  confirmLabel: 'Workspace address',
  cancel: 'Cancel',
}

export type SettingsFormText = typeof english

const initial = {
  name: '88OS Core',
  address: '88os-core',
  zone: 'Asia/Ho_Chi_Minh',
  notifyDue: true,
  notifyReview: true,
  report: 'team@example.com',
  approval: 'outside',
}

type Settings = typeof initial
type Checked = 'name' | 'address' | 'report'

/** Connect: send the settings to your server, which checks them again. Return the message to show, or nothing when they are saved. `fetch` does not throw on 401 or 500: check `response.ok`. */
async function saveSettings(settings: Settings, text: SettingsFormText): Promise<string | void> {
  return text.refused
}

export default function SettingsForm({ text = english }: { text?: SettingsFormText }) {
  const [saved, setSaved] = useState(initial)
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState<'noChanges' | 'unsaved' | 'saved'>('noChanges')
  const [wrong, setWrong] = useState<Partial<Record<Checked, boolean>>>({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const state = useRef<HTMLParagraphElement>(null)
  const save = useRef<HTMLButtonElement>(null)
  const deleteForm = useId()
  const changed = status === 'unsaved'

  useEffect(() => {
    if (!changed) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    addEventListener('beforeunload', warn)
    return () => removeEventListener('beforeunload', warn)
  }, [changed])

  function set<Key extends keyof Settings>(key: Key, value: Settings[Key], field: HTMLInputElement | HTMLSelectElement) {
    setValues((now) => ({ ...now, [key]: value }))
    setStatus('unsaved')
    // An error goes away as soon as it is fixed.
    if (field.validity.valid) setWrong((now) => ({ ...now, [key]: false }))
  }

  function discard(event: FormEvent) {
    event.preventDefault()
    setValues(saved)
    setWrong({})
    setError('')
    setStatus('noChanges')
    state.current?.focus() // the button that had the focus is off now
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const fields = [...form.querySelectorAll<HTMLInputElement>('input[name=name], input[name=address], input[name=report]')]
    setWrong(Object.fromEntries(fields.map((field) => [field.name, !field.validity.valid])))
    const first = fields.find((field) => !field.validity.valid)
    if (first) return first.focus()
    setError('')
    form.inert = true // an edit made while saving would look saved
    setBusy(true)
    const message = await saveSettings(values, text).catch(() => text.offline)
    form.inert = false
    setBusy(false)
    if (message) {
      setError(message)
      save.current?.focus()
      return
    }
    setSaved(values)
    setStatus('saved')
    state.current?.focus()
  }

  const check = (on: 'notifyDue' | 'notifyReview') => (
    <Checkbox label={text[on]} name={on} checked={values[on]} onChange={(event) => set(on, event.target.checked, event.target)} />
  )
  const radio = (value: string, label: string) => (
    <Radio label={label} name="approval" value={value} checked={values.approval === value} onChange={(event) => set('approval', value, event.target)} />
  )

  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: 'Task OS', href: '#task-os' }, { label: text.crumb, href: '#settings' }]}
        crumbsLabel={text.breadcrumb}
      >
        <ButtonLink variant="ghost" href="#account">@admin</ButtonLink>
      </TopBar>

      <main className="settings-page">
        <div className="settings-head">
          <h1>{text.title}</h1>
          <p className="settings-eyebrow">{text.exampleData}</p>
        </div>

        <form noValidate autoComplete="off" onSubmit={submit} onReset={discard}>
          <section className="settings-group">
            <div>
              <h2 className="settings-eyebrow">{text.workspace}</h2>
              <p className="settings-muted">{text.workspaceAbout}</p>
            </div>
            <div className="settings-stack">
              <Input label={text.name} name="name" value={values.name} onChange={(event) => set('name', event.target.value, event.target)}
                required pattern=".*\S.*" maxLength={40} error={wrong.name && text.nameError} />
              <Input label={text.address} name="address" value={values.address} onChange={(event) => set('address', event.target.value, event.target)}
                required pattern="[a-z0-9\-]+" autoCapitalize="none" spellCheck={false} error={wrong.address && text.addressError} hint={text.addressHint} />
              <Select label={text.zone} name="zone" value={values.zone} onChange={(event) => set('zone', event.target.value, event.target)}>
                <option>Asia/Ho_Chi_Minh</option>
                <option>Asia/Singapore</option>
                <option>UTC</option>
              </Select>
            </div>
          </section>

          <section className="settings-group">
            <div>
              <h2 className="settings-eyebrow">{text.notifications}</h2>
              <p className="settings-muted">{text.notificationsAbout}</p>
            </div>
            <div className="settings-stack">
              <div className="settings-checks">
                {check('notifyDue')}
                {check('notifyReview')}
              </div>
              <Input label={text.report} name="report" type="email" value={values.report} onChange={(event) => set('report', event.target.value, event.target)}
                error={wrong.report && text.reportError} hint={text.reportHint} />
            </div>
          </section>

          <section className="settings-group">
            <div>
              <h2 className="settings-eyebrow">{text.agents}</h2>
              <p className="settings-muted">{text.agentsAbout}</p>
            </div>
            <div className="settings-stack">
              <Fieldset legend={text.approval}>
                {radio('outside', text.approvalOutside)}
                {radio('critical', text.approvalCritical)}
              </Fieldset>
            </div>
          </section>

          <div className="settings-save">
            <p className="settings-error" role="alert">{error}</p>
            <div className="settings-head">
              <p className="settings-muted" ref={state} role="status" tabIndex={-1}>{text[status]}</p>
              <div className="settings-row">
                <Button type="reset" variant="ghost" disabled={!changed}>{text.discard}</Button>
                <Button ref={save} type="submit" variant="primary" disabled={!changed} loading={busy}>{busy ? text.saving : text.save}</Button>
              </div>
            </div>
          </div>
        </form>

        <section className="settings-group settings-danger">
          <div>
            <h2 className="settings-eyebrow">{text.danger}</h2>
            <p className="settings-muted">{text.dangerAbout}</p>
          </div>
          <div className="settings-stack">
            <p className="settings-note">{text.deleteAbout}</p>
            <div>
              <Dialog
                open={deleting}
                onOpenChange={setDeleting}
                title={text.delete}
                description={<>{text.confirmBefore} <strong>{saved.address}</strong> {text.confirmAfter}</>}
                trigger={<Button variant="danger">{text.delete}</Button>}
                actions={<>
                  <Button type="submit" form={deleteForm} variant="danger">{text.delete}</Button>
                  <DialogClose render={<Button variant="ghost" />}>{text.cancel}</DialogClose>
                </>}
              >
                {/* This only closes the dialog: send the request to your API here, and check the name and the permission again on the server. */}
                <form id={deleteForm} onSubmit={(event) => { event.preventDefault(); setDeleting(false) }}>
                  <Input label={text.confirmLabel} name="confirm" required pattern={saved.address} title={saved.address} autoComplete="off" autoCapitalize="none" spellCheck={false} />
                </form>
              </Dialog>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
