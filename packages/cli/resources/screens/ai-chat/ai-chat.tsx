'use client'

import { AgentStatus, ArtifactList, ArtifactRow, Button, Logo, TaskCard, TaskProgress, Textarea, TopBar } from '@88os/core'
import { type FormEvent, type KeyboardEvent, type ReactNode, useEffect, useId, useState } from 'react'
import './ai-chat.css'

const english = {
  breadcrumb: 'Breadcrumb',
  agents: 'Agents',
  agent: 'Research Agent',
  running: 'Running',
  title: 'Competitor research',
  exampleData: 'Example data',
  conversation: 'Conversation',
  you: 'You:',
  ask: 'Find 5 competitors in our segment and write a one-page report.',
  ready: 'The report is ready. It compares the prices, sales channels and strengths of all 5.',
  file: 'Competitor report.pdf',
  version: 'Version',
  open: 'Open',
  askTask: 'Create a task for the team to review it by Friday.',
  created: 'I created the task and assigned it to @member.',
  task: 'Review competitor report',
  due: 'Due 25 Dec',
  priority: 'P1 High',
  status: 'To Do',
  askPrices: 'Add the price for each month to the report.',
  collecting: 'I am collecting the prices of each competitor. Version 2 of the report will follow.',
  progress: 'Monthly prices',
  steps: 'steps',
  message: 'Message to Research Agent',
  keys: 'Enter to send, Shift + Enter for a new line.',
  send: 'Send',
  sending: 'Sending',
  refused: 'Could not send the message. Check your connection and try again.',
  offline: 'Could not reach the server. Your message is still here.',
}

export type AiChatText = typeof english

/**
 * Connect: send the text to your server. Return the message to show, or nothing when the server has it. `fetch` does not throw on 401 or 500: check `response.ok`.
 * Add the agent's answers to the log as they arrive, as text and never with dangerouslySetInnerHTML: text from an agent is not trusted HTML.
 */
async function sendMessage(message: string, text: AiChatText): Promise<string | void> {
  return text.refused
}

// Icons from Lucide, ISC license: https://lucide.dev/license
const fileIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
  </svg>
)
const stepsIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />
  </svg>
)

export default function AiChat({ text = english }: { text?: AiChatText }) {
  const [sent, setSent] = useState<{ id: number, message: string }[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const errorId = useId()

  // The latest message is in view, on arrival and after each one sent.
  // With braces: newer browsers return a promise from scrollTo, which React would take for the cleanup.
  useEffect(() => { scrollTo(0, document.documentElement.scrollHeight) }, [sent.length])

  // On a phone Enter is a new line. Enter also ends a word on Vietnamese and Japanese keyboards: isComposing, and 229 in Safari.
  function keyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229 || matchMedia('(pointer: coarse)').matches) return
    event.preventDefault()
    event.currentTarget.form?.requestSubmit()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    const message = draft.trim()
    if (!message || busy) return
    const id = Date.now()
    setSent((now) => [...now, { id, message }]) // before the answer, which can arrive before sendMessage returns
    setDraft('') // the next message can be typed while this one is on its way
    setError('')
    setBusy(true)
    const refusal = await sendMessage(message, text).catch(() => text.offline)
    setBusy(false)
    if (!refusal) return
    setSent((now) => now.filter((item) => item.id !== id))
    setDraft((typed) => [message, typed].filter(Boolean).join('\n'))
    setError(refusal)
  }

  const fromUser = (key: number | string, message: string) => (
    <li key={key} className="chat-from-user"><span className="chat-hidden">{text.you} </span>{message}</li>
  )
  const fromAgent = (time: string, children: ReactNode) => (
    <li className="chat-from-agent">
      <p className="chat-by"><strong>{text.agent}</strong> <span className="chat-time">{time}</span></p>
      {children}
    </li>
  )

  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: text.agents, href: '#agents' }, { label: text.agent, href: '#research-agent' }]}
        crumbsLabel={text.breadcrumb}
      >
        <div role="status"><AgentStatus state="running">{text.running}</AgentStatus></div>
      </TopBar>

      <main className="chat-page">
        <div className="chat-head">
          <h1>{text.title}</h1>
          <p className="chat-eyebrow">{text.exampleData}</p>
        </div>

        <h2 className="chat-hidden" id="chat-title">{text.conversation}</h2>
        <div role="log" aria-labelledby="chat-title">
          <ol className="chat-log" role="list">
            {fromUser('ask', text.ask)}
            {fromAgent('14:02', <>
              <p>{text.ready}</p>
              <ArtifactList>
                <ArtifactRow name={text.file} author={text.agent} version={1} href="#artifact-9" icon={fileIcon} versionLabel={text.version} openLabel={text.open} />
              </ArtifactList>
            </>)}
            {fromUser('task', text.askTask)}
            {fromAgent('14:05', <>
              <p>{text.created}</p>
              <TaskCard taskId="TASK-052" priority="p1" priorityLabel={text.priority} owner="@member" due={text.due} status="todo" statusLabel={text.status}>
                <a href="#task-052">{text.task}</a>
              </TaskCard>
            </>)}
            {fromUser('prices', text.askPrices)}
            {fromAgent('14:09', <>
              <p>{text.collecting}</p>
              <TaskProgress title={text.progress} done={2} total={4} unit={text.steps} icon={stepsIcon} />
            </>)}
            {sent.map(({ id, message }) => fromUser(id, message))}
          </ol>
        </div>

        {/* method="post" keeps the message out of the address when the script does not run. */}
        <form className="chat-composer" method="post" onSubmit={submit}>
          <div>
            <Textarea label={text.message} name="text" required value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={keyDown} aria-describedby={errorId} />
            <p className="chat-error" id={errorId} role="alert">{error}</p>
          </div>
          <div className="chat-send">
            <span className="chat-keys">{text.keys}</span>
            <Button type="submit" variant="primary" loading={busy}>{busy ? text.sending : text.send}</Button>
          </div>
        </form>
      </main>
    </>
  )
}
