// The /cards page of the consumer app: the content card and the empty, loading and error examples of the old kit.
const svg = (names) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${names} style={{ flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} aria-hidden="true"><path d="M12 9v4" /></svg>`
const ICON = svg('strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"')
const OLD_ICON = '<svg class="os-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4" /></svg>'

const ABOUT = 'One place to give commands. The agents run in the cloud behind it.'
const FIRST = 'Create the first task, or send one to the Telegram bot.'
const LOST = 'Could not reach the server. Your data is safe.'

const oldState = (name, role, title, text, button, kind = '') =>
  `<div class="os-empty" data-case="${name}"${role}>${OLD_ICON}<h3>${title}</h3><p>${text}</p><button class="os-btn${kind}" type="button">${button}</button></div>`
const bar = (width) => `<div class="os-skeleton" style="width: ${width}"></div>`

/** The markup of kit/components/cards.html and states.html. */
export const OLD_CARDS = [
  `<article class="os-card" data-case="content"><h3>AgentOS</h3><p class="os-muted os-text-ui">${ABOUT}</p><div class="os-row"><a class="os-btn" href="/forms">View details</a></div></article>`,
  oldState('empty', '', 'No tasks yet', FIRST, 'Create task', ' os-btn-primary'),
  oldState('error', ' role="alert"', 'Tasks did not load', LOST, 'Try again'),
  `<div class="os-card" data-case="loading" role="status"><span class="os-visually-hidden">Loading tasks</span>${bar('30%')}${bar('70%')}${bar('50%')}</div>`,
].join('')

// A Server Component, also the link of the router inside ButtonLink.
export const CARDS_PAGE = `import { Button, ButtonLink, Card, EmptyState, Skeleton } from '@88os/core'
import Link from 'next/link'
const icon = ${ICON}
export default function Page() {
  return <main>
      <Card data-case="content" title="AgentOS" description="${ABOUT}" actions={<ButtonLink render={<Link href="/forms" />}>View details</ButtonLink>} />
      <EmptyState data-case="empty" icon={icon} title="No tasks yet" action={<Button variant="primary">Create task</Button>}>${FIRST}</EmptyState>
      <EmptyState data-case="error" role="alert" icon={icon} title="Tasks did not load" action={<Button>Try again</Button>}>${LOST}</EmptyState>
      <Card data-case="loading"><Skeleton label="Loading tasks" /></Card>
  </main>
}`

// An element made on the server, passed through a client component after a long prop: it arrives as a lazy node.
export const PASSED_FILES = {
  'app/passed/page.tsx': `import Link from 'next/link'
import { Panel } from './panel'
export const dynamic = 'force-dynamic'
export default function Page() { return <Panel notes={'Note. '.repeat(700)} link={<Link href="/forms" />} /> }`,
  'app/passed/panel.tsx': `'use client'
import { ButtonLink } from '@88os/core'
import type { ReactElement } from 'react'
export function Panel({ notes, link }: { notes: string; link: ReactElement }) { return <main><p>{notes}</p><ButtonLink render={link}>Open task</ButtonLink></main> }`,
}
