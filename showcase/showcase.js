import { el } from './dom.js'
import { COMPONENTS } from './fragments.js'
import { componentPage, forAiPage, motionPage, overviewPage, templatesPage, tokensPage } from './pages.js'
import { initParticleFields } from '../kit/particle-field.js'
import { heroEntrance, revealOnScroll } from '../kit/scroll-motion.js'

const ROUTES = {
  overview: ['Overview', overviewPage],
  'for-ai': ['For AI', forAiPage],
  tokens: ['Tokens', tokensPage],
  templates: ['Templates', templatesPage],
  ...Object.fromEntries(COMPONENTS.map(([name, title]) => [`components/${name}`, [title, () => componentPage(name)]])),
  'components/motion': ['Motion', motionPage],
}

const main = document.getElementById('main')
const nav = document.getElementById('nav')
let current
let leavePage = () => {}

function navLinks(prefix) {
  return Object.entries(ROUTES).filter(([route]) => route.startsWith('components/') === prefix)
    .map(([route, [title]]) => el('a', { href: `#/${route}` }, title))
}

function startMotion() {
  const cleanups = [initParticleFields(main)]
  if (window.gsap) cleanups.push(heroEntrance(gsap, main), revealOnScroll(gsap, main)) // absent when the CDN is blocked
  return cleanups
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

  const cleanups = []
  let content
  try {
    content = await page((cleanup) => cleanups.push(cleanup))
  } catch (error) {
    content = [el('div', { class: 'os-empty', role: 'alert' },
      el('h1', {}, 'Page did not load'), el('p', {}, `Không đọc được ${error.message}. Tải lại trang để thử lại.`))]
  }
  const leave = () => cleanups.forEach((cleanup) => cleanup())
  if (current !== route) return leave() // the user moved on while this page was loading
  leavePage()
  leavePage = leave
  main.replaceChildren(...content)
  if (!firstRender) {
    scrollTo(0, 0)
    main.focus({ preventScroll: true })
  }
  cleanups.push(...startMotion())
}

nav.append(...navLinks(false), el('p', { class: 'os-eyebrow' }, 'Components'), ...navLinks(true))
addEventListener('hashchange', render)
render()
