This page builds two screens in a Next.js project where [the package is installed](/docs/getting-started/installation): one from components, one from a copy.

## A page from components

A page with two agents, and a request that waits for a person:

```tsx app/page.tsx
import { AgentCard, PageHeader } from '@88os/core'
import { PublishApproval } from './publish-approval'
import './page.css'

export default function AgentsPage() {
  return (
    <main className="page">
      <PageHeader title="Agents" note="Example data" />
      <div className="agents">
        <AgentCard titleAs="h2" name="Research Agent" agentRole="specialist" state="running" />
        <AgentCard titleAs="h2" name="Publish Agent" agentRole="task" state="approval" />
      </div>
      <PublishApproval />
    </main>
  )
}
```

The package has no layout helpers, so the layout is your own CSS with the variables:

```css app/page.css
.page {
  display: grid;
  gap: var(--os-space-6);
  box-sizing: border-box;
  width: min(100%, 1184px);
  margin: 0 auto;
  padding: var(--os-space-6) var(--os-space-4);
}

.agents {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: var(--os-space-4);
}
```

## A decision

`ApprovalCard` takes two functions, one for each decision. They need state, so the card goes into a Client Component:

```tsx app/publish-approval.tsx
'use client'

import { ApprovalCard } from '@88os/core'
import { useState } from 'react'

export function PublishApproval() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [reason, setReason] = useState<string>()
  return (
    <ApprovalCard
      requestId="r12"
      revision={1}
      titleAs="h2"
      action="Publish 12 posts to the company page"
      requestedBy="Publish Agent"
      permission="Post to Facebook"
      expires="24 Dec 17:00"
      status={status}
      reason={reason}
      onApprove={async () => setStatus('approved')}
      onReject={async (id, revision, text) => {
        setReason(text)
        setStatus('rejected')
      }}
    />
  )
}
```

Start the project and open `http://localhost:3000`:

```sh
npm run dev
```

Approve the request, or reject it with a reason. In a real project both functions call your server, and the server decides: the page of [ApprovalCard](/library/component/approval-card) says what it must check.

## A whole screen

The Library has [screens](/library/screen) that you copy instead of building. This one lists the runs of your agents:

```sh
npx @88os/cli add run-history
```

It writes `run-history.tsx` and `run-history.css` into `components`, or into `src/components` when the project has a `src` folder. Give it an address:

```tsx app/runs/page.tsx
export { default } from '@/components/run-history'
```

Open `http://localhost:3000/runs`. The two files are yours: replace the example data, the words and the call to the server.

## Check it

```sh
npx @88os/cli check
```

It reports colours, fonts, spacing and corners that do not come from the variables. It does not see layout or keyboard use, so also try the page with the keyboard alone and at 320px wide.

Next: [set up the project](/docs/getting-started/project-setup), so that other people and agents work the same way.
