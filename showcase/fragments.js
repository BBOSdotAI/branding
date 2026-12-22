export const COMPONENTS = [
  ['logo', 'Logo', 'Cầu chấm và chữ 88OS.'],
  ['motion', 'Motion', 'Particle và chuyển động cho trang giới thiệu.'],
  ['buttons', 'Buttons', 'Hành động của người dùng.'],
  ['forms', 'Forms', 'Nhập và chọn dữ liệu.'],
  ['badges', 'Badges', 'Status, priority, trễ hạn và nhãn phân loại.'],
  ['cards', 'Cards', 'Task, KPI và khối nội dung.'],
  ['data', 'Data', 'Bảng, danh sách, kanban và biểu đồ.'],
  ['overlays', 'Overlays', 'Dialog, toast và command palette.'],
  ['navigation', 'Navigation', 'Top bar, tabs và app dock.'],
  ['fabric', 'Fabric', 'Agent node và sơ đồ workflow, phần riêng của 88OS.'],
  ['agents', 'Agents', 'Agent, tiến độ, yêu cầu duyệt, cloud computer và file agent làm ra.'],
  ['states', 'States', 'Trống, đang tải, lỗi và trạng thái của agent.'],
]

/** [file name, title, when to use it, width, height] */
export const TEMPLATES = [
  ['landing-hero', 'Landing hero', 'Trang giới thiệu: hero có particle, sơ đồ workflow, ba ý chính.', 1440, 900],
  ['task-dashboard', 'Task dashboard', 'Tổng quan: KPI, biểu đồ, bảng việc cần chú ý.', 1440, 900],
  ['kanban-board', 'Kanban board', 'Bảng việc theo status, có dialog tạo task.', 1440, 900],
  ['login', 'Login', 'Đăng nhập bằng email và mật khẩu, hoặc Google. Điền hai ô rồi bấm Sign in để xem lỗi.', 1440, 900],
  ['settings-form', 'Settings form', 'Form dài chia nhóm, có kiểm tra lỗi, thanh lưu và vùng nguy hiểm.', 1440, 900],
  ['ai-chat', 'AI chat', 'Trò chuyện với agent: có trạng thái, file, task và tiến độ trong câu trả lời.', 1440, 900],
  ['agent-approval', 'Agent approval', 'Yêu cầu chờ duyệt: cái đang xem, cái đang chờ và cái đã quyết định.', 1440, 900],
  ['telegram-mini-app', 'Telegram Mini App', 'Danh sách việc trong Telegram, rộng 360 đến 430px.', 390, 760],
  ['social-cover', 'Social cover', 'Ảnh bài đăng 1080 × 1350.', 1080, 1350],
  ['pitch-slide', 'Pitch slide', 'Slide 1920 × 1080 với sơ đồ agent.', 1920, 1080],
]

const EXAMPLE = /^<section data-example="([^"]+)" data-use="([^"]+)">\n([\s\S]*?)\n<\/section>$/gm

export async function fetchText(path) {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`${path}: ${response.status}`)
  return (await response.text()).replaceAll('\r\n', '\n')
}

/** Reads the examples as text, so the code shown is exactly the code in the kit. */
export async function loadExamples(name) {
  return parseExamples(await fetchText(`kit/components/${name}.html`))
}

export function parseExamples(html) {
  return [...html.matchAll(EXAMPLE)].map(([, title, use, body]) => ({ title, use, code: body.replace(/^ {2}/gm, '') }))
}
