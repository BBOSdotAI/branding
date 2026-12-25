// The /brand page of the consumer app.
export const PATTERNS = ['matrix', 'field', 'dither', 'orbital', 'radial', 'cluster']

const big = "style={{ fontSize: 'var(--os-size-h1)' }}"

// A Server Component.
export const BRAND_FILES = {
  'app/brand/page.tsx': `import { Logo, Pattern, SectionTitle, TopBar } from '@88os/core'
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16, color: 'var(--os-text)' }}>
      <Logo data-case="large" ${big} />
      <Logo data-case="small" />
      <Logo data-case="huge" markOnly style={{ fontSize: 200 }} />
      <Logo data-case="mark" markOnly ${big} />
      <div data-case="light" style={{ boxSizing: 'border-box', padding: 'var(--os-space-8)', borderRadius: 'var(--os-radius)', background: 'var(--os-text)', color: 'var(--os-black)' }}><Logo ${big} /></div>
      <TopBar data-case="bar" brand={{ label: <Logo />, href: '#home' }} />
      <SectionTitle data-case="title" eyebrow="Part 2" title="One agent runs the team" pattern="orbital" />
      ${PATTERNS.map((name) => `<Pattern data-case="${name}" name="${name}" />`).join('\n      ')}
  </div></main>
}`,
}
