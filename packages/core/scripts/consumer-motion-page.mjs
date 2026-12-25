// The /particles, /particles-below and /reveal pages of the consumer app.
export const MODES = ['wave', 'attract', 'disperse', 'orbit', 'sphere']

const CARDS = [['Assign', 'Give work to a person or an agent.'], ['Review', 'An admin approves the work before it is completed.'], ['Report', 'Reports go straight to Telegram.']]

const grid = "style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}"
const stack = "style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}"

export const MOTION_FILES = {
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
