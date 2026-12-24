// The /particles, /particles-below and /reveal pages, next to kit/particle-field.js and the example "Reveal on scroll" of motion.html.
export const MODES = ['wave', 'attract', 'disperse', 'orbit', 'sphere']

// window.field runs the first canvas, to compare a change of mode.
export const OLD_PARTICLES = `<main><div class="os-stack">${MODES.map((mode) => `<canvas data-case="${mode}" aria-hidden="true" style="width: 100%; height: 200px"></canvas>`).join('')}</div></main>
<script type="module">
  import { createParticleField } from 'https://kit.test/particle-field.js'
  for (const canvas of document.querySelectorAll('canvas')) createParticleField(canvas, { mode: canvas.dataset.case })
  window.started = true
</script>`

const CARDS = [['Assign', 'Give work to a person or an agent.'], ['Review', 'An admin approves the work before it is completed.'], ['Report', 'Reports go straight to Telegram.']]
export const OLD_REVEAL = `<main><div class="os-stack"><div class="os-grid" data-case="top">${CARDS.map(([title, text]) => `<article class="os-card"><h3>${title}</h3><p class="os-muted os-text-ui">${text}</p></article>`).join('')}</div></div></main>`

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
