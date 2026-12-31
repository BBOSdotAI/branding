// The /moves, /particles, /shapes, /particles-below and /reveal pages of the consumer app.
export const MODES = ['wave', 'attract', 'disperse', 'orbit', 'sphere']

const CARDS = [['Assign', 'Give work to a person or an agent.'], ['Review', 'An admin approves the work before it is completed.'], ['Report', 'Reports go straight to Telegram.']]

const grid = "style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}"
const stack = "style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}"

export const MOTION_FILES = {
  'app/moves/page.tsx': `'use client'
import { Button, KanbanBoard, KpiTile, LineChart, Tabs, TaskCard, TaskProgress, ToolCall, UsageMeter } from '@88os/core'
import { useState } from 'react'
export default function Page() {
  const [later, setLater] = useState(false)
  return <main>
      <Button onClick={() => setLater(true)}>Refresh</Button>
      <Tabs label="Views" defaultValue="b" tabs={[{ value: 'a', label: later ? 'All the work of the team' : 'Board', content: 'A' }, { value: 'b', label: 'List', content: 'B' }, { value: 'c', label: 'Timeline', content: 'C' }]} />
      <KpiTile data-case="kpi" label="Open" value={later ? '1,264' : '1,248'} />
      <KpiTile data-case="node" label="Owner" value={<b>Lan</b>} />
      <TaskProgress title="Run" done={later ? 4 : 1} total={4} />
      <UsageMeter title="Context" parts={[{ label: 'Files', tokens: later ? 60 : 10 }, { label: 'Messages', tokens: 20 }]} limit={100} />
      <ToolCall call={{ id: 'c', tool: 'search', state: 'done', input: '{}', output: 'Found', durationMs: 1 }} />
      <LineChart data-case="seen" title="Orders" summary={later ? '90 orders' : '30 orders'} label="Orders" max={100} points={(later ? [90, 10, 90, 10, 90] : [10, 20, 30]).map((value, index) => ({ label: 'Day ' + (index + 1), value }))} />
      <KanbanBoard label="Tasks" columns={[{ status: 'todo', cards: [<TaskCard key="1" taskId="TASK-1" priority="p1" due="Today"><a href="#card">Card</a></TaskCard>] }]} />
      <div style={{ height: 1500 }} />
      <LineChart data-case="below" title="Later" label="Later" points={[{ label: 'a', value: 1 }, { label: 'b', value: 2 }]} />
  </main>
}`,
  // A Server Component, also the cards inside Reveal.
  'app/reveal/page.tsx': `import { ButtonLink, Card, Reveal } from '@88os/core'
export default function Page() {
  return <main><div ${stack}>
      <Reveal data-case="top" ${grid}>
        ${CARDS.map(([title, text]) => `<Card title="${title}" description="${text}" />`).join('\n        ')}
      </Reveal>
      <div style={{ height: 1500 }} />
      <Reveal data-case="below" ${grid}>
        <Card title="Later" actions={<ButtonLink href="#later">Read more</ButtonLink>} />
        <Card title="Last" />
      </Reveal>
  </div></main>
}`,
  'app/particles/page.tsx': `'use client'
import { Button, EmptyState, ParticleCanvas, type ParticleMode } from '@88os/core'
import { useState } from 'react'
export default function Page() {
  const [mode, setMode] = useState<ParticleMode>('wave')
  return <main><div ${stack}>
      ${MODES.map((mode) => `<ParticleCanvas data-case="${mode}" mode="${mode}" />`).join('\n      ')}
      <ParticleCanvas data-case="live" mode={mode} />
      <Button onClick={() => setMode('sphere')}>Change mode</Button>
      <EmptyState data-case="empty" title="Agents are working" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>The report appears here.</EmptyState>
  </div></main>
}`,
  'app/shapes/page.tsx': `'use client'
import { Button, ParticleCanvas, type ParticleShape, type ParticleState } from '@88os/core'
import { useState } from 'react'
const row: ParticleShape = (index, count) => ({ x: (index / count) * 2 - 1, y: 0, z: 1 })
export default function Page() {
  const [shape, setShape] = useState<ParticleShape | undefined>('sphere')
  const [state, setState] = useState<ParticleState>('idle')
  const [spread, setSpread] = useState(0)
  const [paused, setPaused] = useState(false)
  return <main><div ${stack}>
      <div>
        <Button onClick={() => setShape('wave')}>Wave</Button>
        <Button onClick={() => setShape(() => row)}>Row</Button>
        <Button onClick={() => setShape(undefined)}>No shape</Button>
        <Button onClick={() => setState('thinking')}>Think</Button>
        <Button onClick={() => setSpread(0.5)}>Spread</Button>
        <Button onClick={() => setPaused(!paused)}>Pause</Button>
      </div>
      <ParticleCanvas data-case="live" shape={shape} state={state} spread={spread} paused={paused} style={{ height: 400 }} />
      <ParticleCanvas data-case="tall" shape="galaxy" style={{ width: 200, height: 400 }} />
      <div style={{ height: 1500 }} />
  </div></main>
}`,
  'app/particles-below/page.tsx': `'use client'
import { Button, ParticleCanvas } from '@88os/core'
import { useState } from 'react'
export default function Page() {
  const [shown, setShown] = useState(true)
  return <main>
      <Button onClick={() => setShown(false)}>Remove</Button>
      <div style={{ height: 2000 }} />
      {shown && <ParticleCanvas />}
      <div style={{ height: 1000 }} />
  </main>
}`,
}
