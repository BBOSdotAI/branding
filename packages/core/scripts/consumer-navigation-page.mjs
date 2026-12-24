// The /navigation page of the consumer app: the top bar and dock examples of the old kit.
const PATHS = ['M3 10l9-7 9 7v11H3z', 'M4 6h16M4 12h16M4 18h16', 'M12 4l8 16H4z']
const DRAW = 'viewBox="0 0 24 24" aria-hidden="true"'
const oldIcon = (d) => `<svg class="os-icon" ${DRAW}><path d="${d}" /></svg>`
const icon = (d) => `<svg width="20" height="20" fill="none" stroke="currentColor" style={{ flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} ${DRAW}><path d="${d}" /></svg>`

const PLACES = [['Home', '/navigation'], ['Tasks', '/forms'], ['Team', '/cards']]
export const LONG = 'Customer onboarding and renewal pipeline'

const oldCrumbs = (crumbs) => `<nav aria-label="Breadcrumb"><ol class="os-breadcrumb">${crumbs.map(([label, href], index) =>
  `<li><a href="${href}"${index === crumbs.length - 1 ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ol></nav>`
const EXAMPLE = [['Projects', '#projects'], ['Task OS', '#task-os']]
const DEEP = [['Projects', '/forms'], ['Task OS', '/cards'], [LONG, '#here']]

/** The markup of kit/components/navigation.html, and a top bar as the templates fill it. The mark of the old logo is left out. */
export const OLD_NAVIGATION = [
  '<style>.os-logo::before { display: none }</style>',
  `<header class="os-topbar" data-case="bar"><span class="os-logo">88OS</span>${oldCrumbs(EXAMPLE)}<button class="os-btn os-btn-primary" type="button">Create task</button></header>`,
  `<header class="os-topbar" data-case="linked"><a class="os-logo" href="#home">88OS</a>${oldCrumbs(DEEP)}<a class="os-btn os-btn-ghost" href="#account">@admin</a></header>`,
  `<nav class="os-dock" aria-label="Apps" data-case="dock">${PLACES.map(([label, href], index) => `<a href="${href}"${index ? '' : ' aria-current="page"'}>${oldIcon(PATHS[index])}${label}</a>`).join('')}</nav>`,
].join('')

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
