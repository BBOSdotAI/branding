/** The sidebar of /docs, in order. Except for '', 'icons' and 'tokens', each page is one "##" section of DESIGN.md. */
export const DOC_PAGES = [
  { group: 'Start', slug: '', title: 'Getting started', description: 'Ba bước để một project mới làm đúng brand mà không phải giải thích lại.' },
  { group: 'Start', slug: 'overview', title: 'Overview', description: 'Kit gồm những file nào, cài ra sao, và các bước cho mỗi việc làm giao diện.' },
  { group: 'Foundations', slug: 'colors', title: 'Colors', description: 'Đen, trắng, xám; màu chỉ dành cho status, trạng thái agent và priority.' },
  { group: 'Foundations', slug: 'typography', title: 'Typography', description: 'Ba bộ chữ, mỗi bộ dùng cho việc gì, cỡ chữ và cách viết số.' },
  { group: 'Foundations', slug: 'layout', title: 'Layout', description: 'Lưới 8px, vùng chạm 44px và cách bố cục chạy từ 360px trở lên.' },
  { group: 'Foundations', slug: 'elevation-depth', title: 'Elevation & Depth', description: 'Chiều sâu đến từ ba mức nền và viền 1px, không có bóng đổ.' },
  { group: 'Foundations', slug: 'shapes', title: 'Shapes', description: 'Góc bo, viền, tên icon theo nghĩa, hình của vai trò agent và cách dùng logo.' },
  { group: 'Foundations', slug: 'icons', title: 'Icons', description: 'Mỗi nghĩa một icon Lucide. Tên icon là tên trong lucide-react.' },
  { group: 'Foundations', slug: 'tokens', title: 'Tokens', description: 'Mọi giá trị nằm trong tokens.css. Bấm Copy để lấy tên biến.' },
  { group: 'Foundations', slug: 'motion-micro-interaction', title: 'Motion & Micro-interaction', description: 'Chuyển động giải thích một thay đổi, không để trang trí. Có thể bấm thử năm kiểu particle.' },
  { group: 'Guidelines', slug: 'voice-content-strategy', title: 'Voice & Content Strategy', description: 'Mỗi màn hình một ngôn ngữ, cách viết nút và báo lỗi, và tin nhắn của bot Telegram.' },
  { group: 'Guidelines', slug: 'components', title: 'Components', description: 'Luật dùng component và template, bảng component React, và các điểm tiếp cận cần kiểm tra.' },
  { group: 'Guidelines', slug: 'dos-and-donts', title: "Do's and Don'ts", description: 'Bảng nên và không nên, để đối chiếu nhanh trước khi báo xong.' },
]

export const docPath = (slug: string) => (slug ? `/docs/${slug}` : '/docs')
