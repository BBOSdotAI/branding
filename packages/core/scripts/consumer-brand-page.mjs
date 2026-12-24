// The /brand page next to the examples of kit/components/logo.html and patterns.html.
export const PATTERNS = ['matrix', 'field', 'dither', 'orbital', 'radial', 'cluster']
const large = 'font-size: var(--os-size-h1)'
const lightBox = 'padding: var(--os-space-8); border-radius: var(--os-radius); background: var(--os-text); color: var(--os-black)'

export const OLD_BRAND = [
  `<span class="os-logo" data-case="large" style="${large}">88OS</span>`,
  '<span class="os-logo" data-case="small">88OS</span>',
  // Large enough for one missing dot to show.
  '<span class="os-logo" data-case="huge" style="font-size: 200px"><span class="os-visually-hidden">88OS</span></span>',
  `<span class="os-logo" data-case="mark" style="${large}"><span class="os-visually-hidden">88OS</span></span>`,
  `<div data-case="light" style="${lightBox}"><span class="os-logo" style="${large}">88OS</span></div>`,
  '<header class="os-topbar" data-case="bar"><a class="os-logo" href="#home">88OS</a></header>',
  '<div class="os-row os-row-between" data-case="title" style="gap: var(--os-space-8)"><div class="os-stack"><p class="os-eyebrow">Part 2</p><h2>One agent runs the team</h2></div><div class="os-pattern" data-pattern="orbital" style="width: 240px" aria-hidden="true"></div></div>',
  ...PATTERNS.map((name) => `<div class="os-pattern" data-pattern="${name}" data-case="${name}" aria-hidden="true"></div>`),
].join('')

const big = "style={{ fontSize: 'var(--os-size-h1)' }}"

// A Server Component. The pages stack as the old .os-stack did.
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
