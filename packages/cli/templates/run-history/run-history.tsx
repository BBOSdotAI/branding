'use client'

import { AgentStatus, Button, ButtonLink, EmptyState, Logo, PageHeader, Select, Skeleton, Table, TopBar } from '@88os/core'
import { useEffect, useRef, useState } from 'react'
import './run-history.css'

const english = {
  /** How dates and money are written. */
  locale: 'en-GB',
  breadcrumb: 'Breadcrumb',
  agents: 'Agents',
  title: 'Run history',
  exampleData: 'Example data',
  filter: 'Status',
  all: 'All statuses',
  table: 'Agent runs',
  agent: 'Agent',
  status: 'Status',
  started: 'Started',
  cost: 'Cost',
  unknown: 'n/a',
  notStarted: 'Not started',
  noMatch: 'No runs with this status.',
  clear: 'Show all statuses',
  loading: 'Loading runs',
  failed: 'Could not load the runs',
  failedHint: 'Check your connection and try again.',
  retry: 'Try again',
  none: 'No runs yet',
  noneHint: 'A run shows here once an agent starts.',
  start: 'Start a run',
  states: {
    queued: 'Queued',
    running: 'Running',
    waiting: 'Waiting',
    approval: 'Approval required',
    done: 'Done',
    failed: 'Failed',
    cancelled: 'Cancelled',
  },
}

export type RunHistoryText = typeof english

export type Run = {
  id: string
  agent: string
  state: keyof RunHistoryText['states']
  /** ISO 8601 with the time zone, or null until the run starts. */
  started: string | null
  /** null when not known: 0 would say that the run was free. */
  cost: number | null
  /** ISO 4217, such as USD. */
  currency: string
}

// Example data: replace it with your own.
const example: Run[] = [
  { id: 'run-1043', agent: 'Sales Agent', state: 'queued', started: null, cost: null, currency: 'USD' },
  { id: 'run-1042', agent: 'Research Agent', state: 'running', started: '2026-12-22T09:05:00Z', cost: 0.42, currency: 'USD' },
  { id: 'run-1041', agent: 'Publish Agent', state: 'approval', started: '2026-12-22T08:40:00Z', cost: 0.07, currency: 'USD' },
  { id: 'run-1040', agent: 'Content Agent', state: 'failed', started: '2026-12-21T16:12:00Z', cost: 0.004, currency: 'USD' },
  { id: 'run-1039', agent: 'Cleanup Agent', state: 'done', started: '2026-12-21T02:00:00Z', cost: 1.8, currency: 'USD' },
]

/** Connect: read the runs from your server, newest first. Throw when it refuses: `fetch` does not throw on 401 or 500, so check `response.ok`. A Server Component cannot pass a plain function as `load`, only a 'use server' one. */
async function loadRuns(): Promise<Run[]> {
  return example
}

/** In the time zone of the reader. */
function time(locale: string, iso: string) {
  const date = new Date(iso)
  const year = date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year, hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' }).format(date)
}

/** An amount too small to show must not read as free. */
function money(locale: string, amount: number, currency: string) {
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency })
  const smallest = 10 ** -(format.resolvedOptions().maximumFractionDigits ?? 2)
  return amount > 0 && amount < smallest ? `< ${format.format(smallest)}` : format.format(amount)
}

export default function RunHistory({ text = english, load = loadRuns }: { text?: RunHistoryText, load?: () => Promise<Run[]> }) {
  const [runs, setRuns] = useState<Run[] | 'failed'>()
  const [attempt, setAttempt] = useState(0)
  const [shown, setShown] = useState('')
  const filter = useRef<HTMLSelectElement>(null)

  // Once, and again on "Try again". Not when `load` changes: one made on each render would load in a loop.
  useEffect(() => {
    let current = true
    load().then((found) => { if (current) setRuns(found) }, () => { if (current) setRuns('failed') })
    return () => { current = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt])

  function retry() {
    setRuns(undefined)
    setAttempt((count) => count + 1)
    filter.current?.focus() // the button that had the focus goes away
  }

  function clear() {
    setShown('')
    filter.current?.focus()
  }

  const matching = Array.isArray(runs) ? runs.filter((run) => !shown || run.state === shown) : []

  function results() {
    if (!runs) return <Skeleton label={text.loading} lines={5} />
    if (runs === 'failed') {
      return <EmptyState role="alert" titleAs="h2" title={text.failed} action={<Button onClick={retry}>{text.retry}</Button>}>{text.failedHint}</EmptyState>
    }
    if (!runs.length) {
      // Leave the action out where a run cannot be started from here.
      return <EmptyState titleAs="h2" title={text.none} action={<ButtonLink variant="primary" href="#new-run">{text.start}</ButtonLink>}>{text.noneHint}</EmptyState>
    }
    return (
      <Table
        pinFirst
        label={text.table}
        columns={[
          { key: 'agent', header: text.agent },
          { key: 'status', header: text.status },
          { key: 'started', header: text.started },
          { key: 'cost', header: text.cost, numeric: true },
        ]}
        rows={matching.map((run) => ({
          id: run.id,
          cells: {
            // The page of a run says what stopped it and has its "Try again".
            agent: <a className="runs-link" href={`#${run.id}`}>{run.agent}</a>,
            status: <AgentStatus state={run.state}>{text.states[run.state]}</AgentStatus>,
            started: run.started === null ? text.notStarted : time(text.locale, run.started),
            cost: run.cost === null ? text.unknown : money(text.locale, run.cost, run.currency),
          },
        }))}
        empty={<div className="runs-none">{text.noMatch} <Button onClick={clear}>{text.clear}</Button></div>}
      />
    )
  }

  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: text.agents, href: '#agents' }, { label: text.title, href: '#runs' }]}
        crumbsLabel={text.breadcrumb}
      >
        <ButtonLink variant="ghost" href="#account">@admin</ButtonLink>
      </TopBar>

      <main className="runs-page">
        <PageHeader
          title={text.title}
          note={text.exampleData}
          filters={
            <Select ref={filter} className="runs-filter" label={text.filter} value={shown} onChange={(event) => setShown(event.target.value)}>
              <option value="">{text.all}</option>
              {Object.entries(text.states).map(([state, label]) => <option key={state} value={state}>{label}</option>)}
            </Select>
          }
        />

        {/* Always on the page: a live region that arrives with its words is not read. */}
        <p className="runs-status" role="status">
          {Array.isArray(runs) && `${shown ? text.states[shown as Run['state']] : text.all}: ${matching.length}`}
        </p>

        {results()}
      </main>
    </>
  )
}
