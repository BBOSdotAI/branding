import type { Translation } from '../doc-types.ts'
import type { doc as english } from './particle-canvas.doc.ts'

export const doc = {
  description: 'Trường chấm của 88OS, cho phần hero, trạng thái đang tải hoặc trạng thái trống. Rộng hết chỗ và cao 200px nếu bạn không đặt kích thước.',
  props: {
    mode: 'wave cho hero, attract cho tiếp nhận, disperse cho tăng trưởng, orbit cho đang xử lý, sphere cho lúc chờ agent. Đổi mode thì chuyển dần từ hình cũ.',
    count: 'Số chấm, nhiều nhất 2000. Canvas nhỏ vẽ ít hơn.',
  },
  guidelines: {
    do: { one: 'Mỗi màn hình một canvas.' },
    dont: { data: 'Không đặt phía sau dữ liệu dày, hay thay cho ảnh sản phẩm hoặc dữ liệu thật.' },
  },
  a11y: {
    decoration: 'Trình đọc màn hình bỏ qua nó: hãy ghi bằng chữ bên cạnh điều đang diễn ra.',
    motion: 'Khi giảm chuyển động, nó là một khung hình đứng yên. Nó cũng nghỉ khi ra khỏi màn hình và khi tab bị ẩn.',
  },
  examples: {
    hero: 'Hero',
    waiting: 'Đang chờ agent',
  },
  previews: {
    waiting: '<EmptyState title="Các agent đang làm việc" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>Báo cáo sẽ hiện ở đây.</EmptyState>',
  },
} satisfies Translation<typeof english>
