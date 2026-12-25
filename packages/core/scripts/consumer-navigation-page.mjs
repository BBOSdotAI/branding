// The /navigation page of the consumer app: the top bar and the dock.
const PATHS = ['M3 10l9-7 9 7v11H3z', 'M4 6h16M4 12h16M4 18h16', 'M12 4l8 16H4z']
const DRAW = 'viewBox="0 0 24 24" aria-hidden="true"'
const icon = (d) => `<svg width="20" height="20" fill="none" stroke="currentColor" style={{ flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} ${DRAW}><path d="${d}" /></svg>`

const PLACES = [['Home', '/navigation'], ['Tasks', '/forms'], ['Team', '/cards']]
const LONG = 'Customer onboarding and renewal pipeline'

const EXAMPLE = [['Projects', '#projects'], ['Task OS', '#task-os']]
const DEEP = [['Projects', '/forms'], ['Task OS', '/cards'], [LONG, '#here']]

const list = (crumbs) => crumbs.map(([label, href]) => `{ label: '${label}', href: '${href}'${href.startsWith('/') ? `, render: <Link href="${href}" />` : ''} }`).join(', ')

// A Server Component, also the links of the router.
export const NAVIGATION_PAGE = `import { AppDock, Button, ButtonLink, TopBar } from '@88os/core'
import Link from 'next/link'
export default function Page() {
  return <main>
      <TopBar data-case="bar" brand={{ label: '88OS' }} crumbs={[${list(EXAMPLE)}]}><Button variant="primary">Create task</Button></TopBar>
      <TopBar data-case="linked" brand={{ label: '88OS', href: '#home' }} crumbs={[${list(DEEP)}]}><ButtonLink variant="ghost" href="#account">@admin</ButtonLink></TopBar>
      <AppDock data-case="dock" items={[${PLACES.map(([label, href], index) => `{ label: '${label}', href: '${href}', current: ${!index}, render: <Link href="${href}" />, icon: ${icon(PATHS[index])} }`).join(', ')}]} />
  </main>
}`
