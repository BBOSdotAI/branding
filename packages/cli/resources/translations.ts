import type { RESOURCES } from './index.ts'

/** Optional, as the translations of a component are: without one, the site shows the English name and description. */
export const TRANSLATIONS: Record<'vi' | 'zh', Partial<Record<keyof typeof RESOURCES, { name: string, description: string }>>> = {
  vi: {
    login: { name: 'Đăng nhập', description: 'Đăng nhập bằng email và mật khẩu, hoặc bằng Google.' },
    'settings-form': { name: 'Cài đặt workspace', description: 'Cài đặt workspace: các ô nhập có kiểm tra, thanh lưu và hộp thoại xóa.' },
    'task-dashboard': { name: 'Tổng quan công việc', description: 'Tổng quan hệ thống: số liệu, biểu đồ và các việc cần chú ý.' },
    'kanban-board': { name: 'Bảng sprint', description: 'Bảng sprint có hộp thoại tạo việc.' },
    'ai-chat': { name: 'Trò chuyện với agent', description: 'Trò chuyện với agent: tệp, công việc, thanh tiến độ và ô nhập tin nhắn.' },
    'agent-approval': { name: 'Duyệt yêu cầu của agent', description: 'Duyệt hoặc từ chối việc agent muốn làm, bên cạnh là hàng chờ.' },
    'run-history': { name: 'Lịch sử chạy', description: 'Lịch sử chạy: các lượt chạy của agent, lọc theo trạng thái, có trạng thái đang tải, lỗi và trống.' },
    'telegram-mini-app': { name: 'Telegram Mini App', description: 'Telegram Mini App: công việc của một người.' },
    'landing-hero': { name: 'Trang giới thiệu', description: 'Trang giới thiệu: phần mở đầu với chùm hạt, đường đi của một yêu cầu và ba thẻ.' },
    'social-cover': { name: 'Ảnh bìa mạng xã hội', description: 'Ảnh bìa cho bài đăng mạng xã hội, 1080 × 1350.' },
    'pitch-slide': { name: 'Slide thuyết trình', description: 'Một slide, 1920 × 1080.' },
  },
  zh: {
    login: { name: '登录', description: '使用邮箱和密码登录，或使用 Google 登录。' },
    'settings-form': { name: '工作区设置', description: '工作区设置：带校验的字段、保存栏和删除对话框。' },
    'task-dashboard': { name: '任务概览', description: '系统概览：数字、图表和需要关注的任务。' },
    'kanban-board': { name: '冲刺看板', description: '带创建任务对话框的冲刺看板。' },
    'ai-chat': { name: '与 Agent 对话', description: '与 Agent 对话：文件、任务、进度条和输入框。' },
    'agent-approval': { name: 'Agent 审批', description: '批准或拒绝 Agent 想做的事，旁边是待办队列。' },
    'run-history': { name: '运行记录', description: '运行记录：按状态筛选 Agent 的运行，包含加载、错误和空状态。' },
    'telegram-mini-app': { name: 'Telegram Mini App', description: 'Telegram Mini App：一个人的任务。' },
    'landing-hero': { name: '落地页', description: '落地页：带粒子的首屏、一个请求的路径和三张卡片。' },
    'social-cover': { name: '社交媒体封面', description: '社交帖子的封面，1080 × 1350。' },
    'pitch-slide': { name: '演示幻灯片', description: '一张幻灯片，1920 × 1080。' },
  },
}
