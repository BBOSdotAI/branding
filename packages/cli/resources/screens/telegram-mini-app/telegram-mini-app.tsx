'use client'

import { Button, TaskCard } from '@88os/core'
import { useEffect } from 'react'
import './telegram-mini-app.css'

const english = {
  title: 'My tasks',
  exampleData: 'Example data',
  list: 'Task list',
  create: 'Create task',
  sync: 'MCP Sync Server',
  contracts: 'Review API contracts',
  telegram: 'Telegram task UX',
  prd: 'Product PRD',
  p0: 'P0 Critical',
  p1: 'P1 High',
  p2: 'P2 Normal',
  todo: 'To Do',
  progress: 'In Progress',
  review: 'In Review',
  done: 'Completed',
  dueToday: 'Due today',
  due23: 'Due 23 Dec',
  due24: 'Due 24 Dec',
  done18: 'Done 18 Dec',
}

export type TelegramMiniAppText = typeof english

// Example data: replace it with your own.
const tasks = [
  { id: '031', title: 'sync', priority: 'p0', status: 'progress', due: 'dueToday' },
  { id: '033', title: 'contracts', priority: 'p1', status: 'review', due: 'due23' },
  { id: '042', title: 'telegram', priority: 'p1', status: 'todo', due: 'due24' },
  { id: '018', title: 'prd', priority: 'p2', status: 'done', due: 'done18' },
] as const

const SDK = 'https://telegram.org/js/telegram-web-app.js'

type WebApp = {
  ready(): void
  expand(): void
  isVersionAtLeast(version: string): boolean
  setHeaderColor(color: string): void
  setBackgroundColor(color: string): void
  setBottomBarColor(color: string): void
}

/** Runs once Telegram's script is there. Send app.initData to your server and verify it there before you show any real task. */
function setUp() {
  const app = (window as { Telegram?: { WebApp?: WebApp } }).Telegram?.WebApp
  if (!app) return false
  const background = getComputedStyle(document.documentElement).getPropertyValue('--os-bg').trim()
  app.ready()
  app.expand() // at half height the button would start below the screen
  // Older clients throw on a custom colour.
  if (app.isVersionAtLeast('6.9')) {
    app.setHeaderColor(background)
    app.setBackgroundColor(background)
  }
  if (app.isVersionAtLeast('7.10')) app.setBottomBarColor(background)
  return true
}

export default function TelegramMiniApp({ text = english }: { text?: TelegramMiniAppText }) {
  useEffect(() => {
    // Already there when the layout of the project loads the script itself.
    if (setUp()) return
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SDK}"]`)
    if (!script) {
      script = Object.assign(document.createElement('script'), { src: SDK })
      document.head.append(script)
    }
    script.addEventListener('load', setUp)
    return () => script.removeEventListener('load', setUp)
  }, [])

  return (
    <main className="mini-app">
      <header className="mini-app-head">
        <h1>{text.title}</h1>
        <span className="mini-app-eyebrow">{text.exampleData}</span>
      </header>
      <h2 className="mini-app-hidden">{text.list}</h2>
      <ul className="mini-app-tasks" role="list">
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskCard taskId={`TASK-${task.id}`} priority={task.priority} priorityLabel={text[task.priority]} due={text[task.due]} status={task.status} statusLabel={text[task.status]}>
              <a href={`#task-${task.id}`}>{text[task.title]}</a>
            </TaskCard>
          </li>
        ))}
      </ul>
      {/* Connect: open your form for a new task here. */}
      <div className="mini-app-actions"><Button variant="primary">{text.create}</Button></div>
    </main>
  )
}
