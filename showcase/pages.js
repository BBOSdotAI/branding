import { codeBlock, copyButton, el, pageHeader, pagePreview, preview } from './dom.js'
import { COMPONENTS, fetchText, loadExamples, TEMPLATES } from './fragments.js'
import { createParticleField, PARTICLE_MODES } from '../kit/particle-field.js'

export async function overviewPage() {
  const [cards, badges, fabric] = await Promise.all(['cards', 'badges', 'fabric'].map(loadExamples))
  const pick = (examples, title) => preview(examples.find((example) => example.title === title).code)
  return [
    el('header', { class: 'os-hero' },
      el('canvas', { 'data-particle': 'wave', 'aria-hidden': 'true' }),
      el('p', { class: 'os-eyebrow', 'data-enter': '' }, '88OS Brand Kit'),
      el('h1', { 'data-enter': '' }, 'Intelligence in Motion'),
      el('p', { class: 'os-muted', 'data-enter': '' }, 'Token, component và luật thương hiệu trong một thư mục. Đưa cho AI là làm ra giao diện đúng 88OS.'),
      el('div', { class: 'os-row', 'data-enter': '' },
        el('a', { class: 'os-btn os-btn-primary', href: '#/for-ai' }, 'Set up for AI'),
        el('a', { class: 'os-btn', href: '#/components/buttons' }, 'Browse components'))),
    el('div', { class: 'sc-mosaic' },
      el('h2', {}, 'Building blocks'),
      pick(fabric, 'Workflow'), pick(cards, 'KPI tile'),
      el('div', { class: 'os-grid' }, pick(cards, 'Task card'), pick(badges, 'Status'), pick(badges, 'Priority'))),
  ]
}

export async function componentPage(name) {
  const [, title, description] = COMPONENTS.find(([id]) => id === name)
  const examples = await loadExamples(name)
  return [
    pageHeader(title, description),
    ...examples.map(({ title, use, code }) => el('section', { class: 'sc-example' },
      el('h2', {}, title),
      el('p', { class: 'os-muted' }, use),
      preview(code),
      codeBlock(code, 'HTML'))),
  ]
}

export async function templatesPage() {
  const sources = await Promise.all(TEMPLATES.map(([name]) => fetchText(`kit/templates/${name}.html`)))
  return [
    pageHeader('Templates', 'Trang hoàn chỉnh để bắt đầu từ đó. Cách chép vào project và cách xuất PNG nằm ở mục Components trong DESIGN.md.'),
    ...TEMPLATES.map(([name, title, use, width, height], index) => el('section', { class: 'sc-example' },
      el('div', { class: 'os-row os-row-between' }, el('h2', {}, title), el('a', { class: 'os-btn', href: `kit/templates/${name}.html`, target: '_blank' }, 'Open page')),
      el('p', { class: 'os-muted' }, use),
      pagePreview(`kit/templates/${name}.html`, title, width, height),
      codeBlock(sources[index], `${name}.html`))),
  ]
}

export async function motionPage(onLeave) {
  const canvas = el('canvas', { class: 'sc-particles', 'aria-hidden': 'true' })
  const field = createParticleField(canvas, { mode: 'sphere' })
  onLeave(field.destroy)

  const buttons = PARTICLE_MODES.map((mode) => el('button', { class: 'os-btn', type: 'button', 'aria-pressed': mode === 'sphere' }, mode))
  for (const button of buttons) {
    button.addEventListener('click', () => {
      field.setMode(button.textContent)
      for (const other of buttons) other.setAttribute('aria-pressed', other === button)
    })
  }
  return [
    ...await componentPage('motion'),
    el('section', { class: 'sc-example' },
      el('h2', {}, 'Particle modes'),
      el('p', { class: 'os-muted' }, 'Bấm để đổi kiểu. Khi nào dùng kiểu nào nằm ở mục Motion trong DESIGN.md.'),
      el('div', { class: 'os-row' }, ...buttons),
      canvas),
  ]
}

/** Names come from tokens.css and values from the browser, so nothing is copied by hand. */
function readTokens() {
  const sheet = [...document.styleSheets].find(({ href }) => href?.endsWith('/tokens.css'))
  const root = [...sheet.cssRules].find((rule) => rule.selectorText === ':root')
  const computed = getComputedStyle(document.documentElement)
  return [...root.style].filter((name) => name.startsWith('--os-')).map((name) => [name, computed.getPropertyValue(name).trim()])
}

const VIETNAMESE = 'Trí tuệ vận hành: ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ 0123456789'
const FONTS = [['--os-font-display', 'Plus Jakarta Sans', [500, 600, 700]], ['--os-font-sans', 'Inter', [400, 500, 600]], ['--os-font-mono', 'IBM Plex Mono', [400]]]

const TOKEN_GROUPS = [
  ['Color', (name, value) => value.startsWith('#'), (name) => el('div', { class: 'sc-swatch', style: `background: var(${name})` })],
  ['Type size', (name) => name.startsWith('--os-size-'), (name) => el('p', { class: 'sc-type', style: `font-size: var(${name}); font-family: var(--os-font-${/h\d$/.test(name) ? 'display' : 'sans'})` }, 'Tiến độ')],
  ['Spacing', (name) => name.startsWith('--os-space-'), (name) => el('div', { class: 'sc-bar', style: `width: var(${name})` })],
  ['Shape', (name) => name.startsWith('--os-radius'), (name) => el('div', { class: 'sc-corner', style: `border-radius: var(${name})` })],
  ['Motion (hover)', (name) => name.startsWith('--os-duration-'), (name) => el('div', { class: 'sc-motion', style: `transition-duration: var(${name})` })],
]

export async function tokensPage() {
  const tokens = readTokens()
  return [
    pageHeader('Tokens', 'Mọi giá trị nằm trong kit/tokens.css. Bấm Copy để lấy tên biến.'),
    ...TOKEN_GROUPS.map(([title, matches, sample]) => el('section', { class: 'sc-example' },
      el('h2', {}, title),
      el('div', { class: 'os-grid' }, ...tokens.filter(([name, value]) => matches(name, value)).map(([name, value]) =>
        el('div', { class: 'os-card' },
          sample(name),
          el('code', { class: 'os-text-ui' }, name),
          el('div', { class: 'os-row os-row-between' }, el('span', { class: 'os-mono' }, value), copyButton(() => `var(${name})`))))))),
    el('section', { class: 'sc-example' },
      el('h2', {}, 'Typefaces'),
      ...FONTS.flatMap(([variable, family, weights]) => weights.map((weight) =>
        el('div', { class: 'os-card' },
          el('p', { class: 'os-mono' }, `${family} ${weight}`),
          el('p', { style: `font-family: var(${variable}); font-weight: ${weight}` }, VIETNAMESE))))),
  ]
}

const PROMPTS = [
  ['Dashboard', 'Đọc 88os/DESIGN.md rồi làm trang dashboard cho dự án này: 4 KPI, một line chart, bảng task. Dùng đúng token và class của kit. Chạy node 88os/check-brand.mjs và sửa hết lỗi trước khi báo xong.'],
  ['Restyle a page', 'Đọc 88os/DESIGN.md rồi chuyển trang này sang brand 88OS. Giữ nguyên nội dung và hành vi. Chạy node 88os/check-brand.mjs trước và sau, báo số lỗi còn lại.'],
  ['Telegram message', 'Đọc mục Voice & Content Strategy trong 88os/DESIGN.md rồi viết hàm tạo tin nhắn bot khi task đổi trạng thái: emoji, nhãn, mã task, một hành động chính, escape HTML.'],
]

export async function forAiPage() {
  const [snippet, design] = await Promise.all([fetchText('kit/agents-snippet.md'), fetchText('kit/DESIGN.md')])
  const step = (title, text, ...content) => el('section', { class: 'sc-example' }, el('h2', {}, title), el('p', { class: 'os-muted' }, text), ...content)
  return [
    pageHeader('For AI', 'Ba bước để một project mới làm đúng brand mà không phải giải thích lại.'),
    step('1. Add the kit', 'HTML thường: chép cả thư mục kit vào gốc project và đặt tên là 88os. Project có shadcn/ui: chạy npm run serve ở repo này, rồi chạy một trong hai lệnh add trong project đó. Cách nạp font và CSS nằm trong DESIGN.md.',
      codeBlock('cp -r path/to/branding/kit ./88os', 'Plain HTML'),
      codeBlock('npx shadcn@4.24.1 add http://127.0.0.1:4888/r/88os.json --yes --overwrite', 'shadcn/ui, CSS in app/ or src/'),
      codeBlock('npx shadcn@4.24.1 add http://127.0.0.1:4888/r/88os-src.json --yes --overwrite', 'shadcn/ui, CSS in src/app/')),
    step('2. Tell the agent', 'Dán đoạn này vào AGENTS.md hoặc CLAUDE.md. AI không tự tìm đọc DESIGN.md nếu không được nhắc.',
      codeBlock(snippet, 'AGENTS.md')),
    step('3. Ask for work', 'Prompt mẫu. Đổi phần nội dung cho hợp project.',
      ...PROMPTS.map(([label, prompt]) => codeBlock(prompt, label))),
    step('DESIGN.md', 'Toàn bộ luật AI sẽ đọc. Có thể dán thẳng vào ChatGPT hoặc công cụ không đọc được file.',
      codeBlock(design, 'kit/DESIGN.md')),
  ]
}
