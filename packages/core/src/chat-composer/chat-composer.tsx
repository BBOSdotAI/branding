'use client'

import * as stylex from '@stylexjs/stylex'
import { useRef, useState, type ComponentProps, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react'
import type { Answer } from '../answer.ts'
import { Button } from '../button/button.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { noticeStyles } from '../notice-styles.ts'
import type { PopoverProps } from '../popover/popover.tsx'
import { Select } from '../select/select.tsx'
import { Textarea } from '../textarea/textarea.tsx'
import { size } from '../theme/tokens.stylex.ts'
import { useRequest } from '../use-request.ts'
import { AttachButton, AttachedFiles, Permissions, type Permission } from './composer-parts.tsx'

const styles = stylex.create({
  tools: { alignItems: 'flex-end' },
  send: { display: 'flex', gap: size['--os-space-2'], marginInlineStart: 'auto' },
})

const LABELS = {
  message: 'Message',
  attach: 'Attach files',
  files: 'Attached files',
  remove: 'Remove',
  model: 'Model',
  permissions: 'Permissions',
  permissionsHint: 'What the agent may do for this message without asking again.',
  noPermission: 'The agent asks before it acts',
  send: 'Send',
  sending: 'Sending',
  stop: 'Stop',
  stopping: 'Stopping',
  error: 'Could not send. Check your connection and try again.',
}

export type ChatMessage = { text: string; files: File[]; model?: string; permissions: string[] }

export type ChatComposerProps = Omit<ComponentProps<'form'>, 'children' | 'onSubmit' | 'action'> & {
  /** Sends the message. Return the message to show when the server refuses: the text stays, and the person can try again. */
  onSend(message: ChatMessage): Answer
  /** The agent is answering: Stop takes the place of Send. The person can write the next message, not send it. */
  running?: boolean
  onStop?(): Answer
  /** The models to choose from, the first one chosen. */
  models?: { value: string; label: string }[]
  /** What the person can let the agent do. */
  permissions?: Permission[]
  /** The values that are on from the start. */
  defaultPermissions?: string[]
  /** Which files can be attached, as in <input accept>, or true for all. */
  attach?: boolean | string
  defaultText?: string
  placeholder?: string
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
  /** Where the permissions open, when a theme is set on a part of the page. Pass the ref, not ref.current. */
  container?: PopoverProps['container']
}

// An input method uses Enter to choose a word. Safari ends the word before the key, and only the old key code tells.
const writesWord = (event: KeyboardEvent) => event.nativeEvent.isComposing || event.keyCode === 229
// The keyboard of a phone has no Shift+Enter.
const hasTouchKeyboard = () => window.matchMedia?.('(pointer: coarse)').matches

export function ChatComposer({
  onSend, running = false, onStop, models, permissions, defaultPermissions = [], attach = false, defaultText = '', placeholder, labels, container, className, ...props
}: ChatComposerProps) {
  const words = { ...LABELS, ...labels }
  const field = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState(defaultText)
  const [files, setFiles] = useState<File[]>([])
  const [model, setModel] = useState(models?.[0]?.value)
  const [granted, setGranted] = useState(defaultPermissions)
  const sending = useRequest(words.error)
  const stopping = useRequest(words.error)
  const blank = !text.trim()

  async function send() {
    if (running || blank || sending.sending) return
    field.current?.focus() // Send goes away while the agent answers
    const accepted = await sending.send(() => onSend({ text: text.trim(), files, model, permissions: granted }))
    if (!accepted) return
    setText('')
    setFiles([])
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.shiftKey || writesWord(event) || hasTouchKeyboard()) return
    event.preventDefault()
    if (!event.repeat) send()
  }

  // The second click of a double click on Send would land on Stop.
  const once = (run: () => void) => (event: MouseEvent) => { if (event.detail < 2) run() }

  return (
    <form
      {...props}
      className={classNames(stylex.props(cardStyles.card).className, className)}
      onSubmit={(event: FormEvent) => { event.preventDefault(); event.stopPropagation() }}
    >
      <Textarea ref={field} label={words.message} placeholder={placeholder} value={text} readOnly={sending.sending} onChange={(event) => setText(event.target.value)} onKeyDown={onKeyDown} />
      <AttachedFiles files={files} label={words.files} remove={words.remove} locked={sending.sending} onRemove={(file) => { setFiles(files.filter((other) => other !== file)); field.current?.focus() }} />
      {(sending.refusal || stopping.refusal) && <p {...stylex.props(noticeStyles.error)} role="alert">{sending.refusal || stopping.refusal}</p>}
      <div {...stylex.props(cardStyles.row, styles.tools)}>
        {attach && <AttachButton label={words.attach} accept={attach === true ? undefined : attach} locked={sending.sending} onFiles={(added) => setFiles((now) => [...now, ...added])} />}
        {models && (
          <Select label={words.model} value={model} onChange={(event) => setModel(event.target.value)}>
            {models.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </Select>
        )}
        {permissions && <Permissions permissions={permissions} granted={granted} text={words} container={container} onChange={setGranted} />}
        <div {...stylex.props(styles.send)}>
          {running
            ? onStop && <Button key="stop" loading={stopping.sending} onClick={once(() => stopping.send(onStop))}>{stopping.sending ? words.stopping : words.stop}</Button>
            : <Button key="send" variant="primary" loading={sending.sending} aria-disabled={blank || undefined} onClick={once(send)}>{sending.sending ? words.sending : words.send}</Button>}
        </div>
      </div>
    </form>
  )
}
