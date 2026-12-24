import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-card.doc.ts'

export const doc = {
  description: 'Một agent trong danh sách: tên, vai trò và trạng thái. Số cạnh của hình là vai trò.',
  props: {
    name: 'Một liên kết, khi đó phủ lên cả thẻ, hoặc chữ thường khi không có trang để mở.',
    agentRole: 'Vẽ hình và quyết định nhãn tiếng Anh.',
    state: 'Hiện bằng AgentStatus.',
    roleLabel: 'Chữ của bạn cho vai trò.',
    stateLabel: 'Chữ của bạn cho trạng thái.',
    titleAs: 'Cấp của tiêu đề. Hình thức không đổi.',
  },
  guidelines: {
    do: { link: 'Truyền một liên kết, ví dụ <Link href="/agents/7">. Component liên kết tự viết phải chuyển className xuống thẻ <a>.' },
    dont: { controls: 'Không đặt nút hay liên kết khác trong thẻ có tên là liên kết: liên kết nằm đè lên.' },
  },
  a11y: {
    link: 'Khi có liên kết, cả thẻ là một điểm dừng Tab, và vòng focus bao quanh thẻ.',
    shape: 'Screen reader bỏ qua hình vẽ: vai trò được viết bằng chữ ngay cạnh.',
  },
  examples: {
    linked: 'Agent có trang riêng',
    plain: 'Agent không có trang',
  },
  previews: {
    linked: '<AgentCard name={<a href="#agent-3">Research Agent</a>} agentRole="specialist" roleLabel="Chuyên môn" stateLabel="Đang chạy" state="running" />',
    plain: '<AgentCard name="Lookup Agent" agentRole="atomic" roleLabel="Đơn lẻ" stateLabel="Rảnh" state="idle" />',
  },
} satisfies Translation<typeof english>
