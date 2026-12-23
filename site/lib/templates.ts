/** Files in kit/templates. width and height are the size of the page in the preview. */
export const TEMPLATES = [
  { name: 'landing-hero', title: 'Landing hero', category: 'Marketing', use: 'Trang giới thiệu: hero có particle, sơ đồ workflow, ba ý chính.', width: 1440, height: 900 },
  { name: 'task-dashboard', title: 'Task dashboard', category: 'Dashboard', use: 'Tổng quan: KPI, biểu đồ, bảng việc cần chú ý.', width: 1440, height: 900 },
  { name: 'kanban-board', title: 'Kanban board', category: 'Dashboard', use: 'Bảng việc theo status, có dialog tạo task.', width: 1440, height: 900 },
  { name: 'login', title: 'Login', category: 'Form', use: 'Đăng nhập bằng email và mật khẩu, hoặc Google. Điền hai ô rồi bấm Sign in để xem lỗi.', width: 1440, height: 900 },
  { name: 'settings-form', title: 'Settings form', category: 'Form', use: 'Form dài chia nhóm, có kiểm tra lỗi, thanh lưu và vùng nguy hiểm.', width: 1440, height: 900 },
  { name: 'ai-chat', title: 'AI chat', category: 'Agent', use: 'Trò chuyện với agent: có trạng thái, file, task và tiến độ trong câu trả lời.', width: 1440, height: 900 },
  { name: 'agent-approval', title: 'Agent approval', category: 'Agent', use: 'Yêu cầu chờ duyệt: cái đang xem, cái đang chờ và cái đã quyết định.', width: 1440, height: 900 },
  { name: 'telegram-mini-app', title: 'Telegram Mini App', category: 'Mobile', use: 'Danh sách việc trong Telegram, rộng 360 đến 430px.', width: 390, height: 760 },
  { name: 'social-cover', title: 'Social cover', category: 'Media', use: 'Ảnh bài đăng 1080 × 1350.', width: 1080, height: 1350 },
  { name: 'pitch-slide', title: 'Pitch slide', category: 'Media', use: 'Slide 1920 × 1080 với sơ đồ agent.', width: 1920, height: 1080 },
]

/** The filter on /templates. */
export const CATEGORIES = ['Dashboard', 'Form', 'Agent', 'Marketing', 'Mobile', 'Media']
