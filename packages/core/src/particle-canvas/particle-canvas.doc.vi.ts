import type { Translation } from '../doc-types.ts'
import type { doc as english } from './particle-canvas.doc.ts'

export const doc = {
  description: 'Trường chấm của 88OS, cho phần hero, trạng thái đang tải hoặc trạng thái trống. Rộng hết chỗ và cao 200px nếu bạn không đặt kích thước.',
  props: {
    mode: 'wave cho hero, attract cho tiếp nhận, disperse cho tăng trưởng, orbit cho đang xử lý, sphere cho lúc chờ agent. Đổi mode thì chuyển dần từ hình cũ.',
    shape: 'Một hình thay cho mode. Chấm né con trỏ và bung ra khi bấm. Sáu hình cuối là hình của Pattern. Một hàm thì trả về chỗ của từng chấm: x và y từ -1 tới 1 quanh tâm, y hướng xuống, z từ -1 là xa tới 1 là gần. time tính bằng giây.',
    state: 'Voice agent đang làm gì. Cần có shape. thinking luôn là bốn quả cầu, dù shape là gì.',
    spread: 'Từ 0 tới 1: chấm tản ra và mờ dần, ví dụ khi cuộn trang. Cần có shape.',
    paused: 'Dừng chấm tại chỗ. Đổi hình hay đổi màu thì vẫn vẽ lại.',
    count: 'Số chấm, nhiều nhất 2000, hoặc 5000 khi có shape. Canvas nhỏ vẽ ít hơn.',
  },
  guidelines: {
    do: {
      one: 'Mỗi màn hình một canvas.',
      even: 'Với hình tự vẽ, xếp chấm thành hàng đều: xếp ngẫu nhiên thì vón cục. Đặt hàm ở ngoài component.',
    },
    dont: { data: 'Không đặt phía sau dữ liệu dày, hay thay cho ảnh sản phẩm hoặc dữ liệu thật.' },
  },
  a11y: {
    decoration: 'Trình đọc màn hình bỏ qua nó: hãy ghi bằng chữ bên cạnh điều đang diễn ra.',
    motion: 'Khi giảm chuyển động, nó là một khung hình đứng yên. Nó cũng nghỉ khi ra khỏi màn hình và khi tab bị ẩn.',
    pause: 'Nó chuyển động suốt lúc còn trên màn hình, nên hãy có nút bật paused.',
  },
  examples: {
    hero: 'Hero',
    voice: 'Voice agent',
    figure: 'Một hình của thương hiệu',
    own: 'Hình tự vẽ',
    waiting: 'Đang chờ agent',
  },
  previews: {
    waiting: '<EmptyState title="Các agent đang làm việc" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>Báo cáo sẽ hiện ở đây.</EmptyState>',
  },
} satisfies Translation<typeof english>
