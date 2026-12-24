import type { Translation } from '../doc-types.ts'
import type { doc as english } from './workflow.doc.ts'

export const doc = {
  description: 'Một trigger, vài agent chạy cùng lúc, một kết quả, nối với nhau bằng đường. Ở chỗ hẹp thì xếp chồng.',
  props: {
    label: 'Đặt tên cho sơ đồ để trình đọc màn hình đọc, nên bắt buộc.',
    start: 'Thứ khởi động luồng. Cùng các prop với AgentNode.',
    agents: 'Các agent đặt cạnh nhau. Đường tới agent đang chạy có chấm chuyển động.',
    end: 'Kết quả đầu ra.',
  },
  guidelines: {
    do: { short: 'Đặt tên ngắn để sơ đồ dễ đọc.' },
    dont: { graph: 'Nó chỉ có một hình dạng. Cần nhiều tầng hoặc nối tự do thì dùng công cụ vẽ sơ đồ, đừng ghép nhiều cái này cạnh nhau.' },
  },
  a11y: {
    order: 'Trình đọc màn hình đọc điểm bắt đầu, danh sách agent, rồi kết quả; các đường được bỏ qua.',
    motion: 'Chấm chuyển động và nhấp nháy dừng khi người dùng chọn giảm chuyển động.',
  },
  examples: {
    leads: 'Tiếp nhận lead',
  },
  previews: {
    leads: '<Workflow label="Tiếp nhận khách tiềm năng" start={{ name: \'Kích hoạt\', detail: \'Khách tiềm năng mới\' }} agents={[{ name: \'Research Agent\', state: \'done\', stateLabel: \'Xong\' }, { name: \'Content Agent\', state: \'running\', stateLabel: \'Đang chạy\' }, { name: \'Publish Agent\', state: \'idle\', stateLabel: \'Rảnh\' }]} end={{ name: \'Báo cáo\', detail: \'Telegram\' }} />',
  },
} satisfies Translation<typeof english>
