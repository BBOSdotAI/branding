export type Example = { slug: string, title: string, use: string, code: string }

/** [file in kit/components, title, description], in the order of the pages. */
const GROUPS = [
  ['logo', 'Logo', 'Cầu chấm và chữ 88OS.'],
  ['patterns', 'Patterns', 'Sáu hoạ tiết pixel cho ảnh bìa, slide và đầu mục.'],
  ['motion', 'Motion', 'Particle và chuyển động cho trang giới thiệu.'],
  ['buttons', 'Buttons', 'Hành động của người dùng.'],
  ['forms', 'Forms', 'Nhập và chọn dữ liệu.'],
  ['badges', 'Badges', 'Status, priority, trễ hạn và nhãn phân loại.'],
  ['cards', 'Cards', 'Task, KPI và khối nội dung.'],
  ['data', 'Data', 'Bảng, danh sách, kanban và biểu đồ.'],
  ['overlays', 'Overlays', 'Dialog, toast và command palette.'],
  ['navigation', 'Navigation', 'Top bar, tabs và app dock.'],
  ['fabric', 'Fabric', 'Agent node và sơ đồ workflow, phần riêng của 88OS.'],
  ['agents', 'Agents', 'Agent, tiến độ, lần chạy lỗi, yêu cầu duyệt, cloud computer và file agent làm ra.'],
  ['states', 'States', 'Trống, đang tải, lỗi và trạng thái của agent.'],
]

const EXAMPLE = /^<section data-example="([^"]+)" data-use="([^"]+)">\n([\s\S]*?)\n<\/section>$/gm

export const slugify = (title: string) => title.toLowerCase().replaceAll("'", '').replace(/[^a-z0-9]+/g, '-')

const parseExamples = (html: string): Example[] => [...html.matchAll(EXAMPLE)]
  .map(([, title, use, body]) => ({ slug: slugify(title), title, use, code: body.replace(/^ {2}/gm, '') }))

/** read returns the text of a file in the kit. */
export const loadGroups = (read: (path: string) => string) => GROUPS
  .map(([file, title, description]) => ({ title, description, examples: parseExamples(read(`components/${file}.html`)) }))

export type ExampleGroup = ReturnType<typeof loadGroups>[number]
