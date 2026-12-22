import { el } from './dom.js'
import { COMPONENTS } from './fragments.js'
import { componentPage, forAiPage, overviewPage, tokensPage } from './pages.js'

const ROUTES = {
  overview: ['Overview', overviewPage],
  'for-ai': ['For AI', forAiPage],
  tokens: ['Tokens', tokensPage],
  ...Object.fromEntries(COMPONENTS.map(([name, title]) => [`components/${name}`, [title, () => componentPage(name)]])),
}

const main = document.getElementById('main')
const nav = document.getElementById('nav')
let current

function navLinks(prefix) {
  return Object.entries(ROUTES).filter(([route]) => route.startsWith('components/') === prefix)
    .map(([route, [title]]) => el('a', { href: `#/${route}` }, title))
}

async function render() {
  if (current && location.hash === '#main') return // the skip link
  const requested = location.hash.slice(2)
  const route = Object.hasOwn(ROUTES, requested) ? requested : 'overview'
  const firstRender = current === undefined
  current = route

  const [title, page] = ROUTES[route]
  document.title = `${title} · 88OS Brand Kit`
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === `#/${route}`) {
      link.setAttribute('aria-current', 'page')
      link.scrollIntoView({ block: 'nearest', inline: 'center' })
    } else link.removeAttribute('aria-current')
  }

  let content
  try {
    content = await page()
  } catch (error) {
    content = [el('div', { class: 'os-empty', role: 'alert' },
      el('h1', {}, 'Page did not load'), el('p', {}, `Không đọc được ${error.message}. Tải lại trang để thử lại.`))]
  }
  if (current !== route) return // the user moved on while this page was loading
  main.replaceChildren(...content)
  if (!firstRender) {
    scrollTo(0, 0)
    main.focus({ preventScroll: true })
  }
}

nav.append(...navLinks(false), el('p', { class: 'os-eyebrow' }, 'Components'), ...navLinks(true))
addEventListener('hashchange', render)
render()
