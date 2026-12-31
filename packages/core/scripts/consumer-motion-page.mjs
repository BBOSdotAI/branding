// The /moves, /particles, /particles-below and /reveal pages of the consumer app.
export const MODES = ['wave', 'attract', 'disperse', 'orbit', 'sphere']

const CARDS = [['Assign', 'Give work to a person or an agent.'], ['Review', 'An admin approves the work before it is completed.'], ['Report', 'Reports go straight to Telegram.']]

const grid = "style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}"
const stack = "style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}"

export const MOTION_FILES = {
  'app/moves/page.tsx': `'use client'
import { Button, KanbanBoard, KpiTile, Tabs, TaskCard, TaskProgress } from '@88os/core'
import { useState } from 'react'
export default function Page() {
  const [later, setLater] = useState(false)
  return <main>
      <Button onClick={() => setLater(true)}>Refresh</Button>
      <Tabs label="Views" defaultValue="b" tabs={[{ value: 'a', label: later ? 'All the work of the team' : 'Board', content: 'A' }, { value: 'b', label: 'List', content: 'B' }, { value: 'c', label: 'Timeline', content: 'C' }]} />
      <KpiTile data-case="kpi" label="Open" value={later ? '1,264' : '1,248'} />
      <KpiTile data-case="node" label="Owner" value={<b>Lan</b>} />
      <TaskProgress title="Run" done={later ? 4 : 1} total={4} />
      <KanbanBoard label="Tasks" columns={[{ status: 'todo', cards: [<TaskCard key="1" taskId="TASK-1" priority="p1" due="Today"><a href="#card">Card</a></TaskCard>] }]} />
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
