import type { Translation } from '../doc-types.ts'
import type { doc as english } from './top-bar.doc.ts'

export const doc = {
  description: 'Đầu mỗi màn hình: đang ở đâu, và một hành động chung.',
  props: {
    brand: 'Tên ở đầu thanh: component Logo, hoặc chữ. Có href hoặc render thì là liên kết; render nhận liên kết của router.',
    crumbs: 'Trang này nằm ở đâu, ngoài cùng trước. Mục cuối là trang hiện tại, và là mục duy nhất hiện trên màn hình từ 640px trở xuống.',
    crumbsLabel: 'Chữ của bạn để đặt tên cho đường dẫn.',
  },
  guidelines: {
    do: { one: 'Đặt một hành động chung, hoặc trạng thái của trang, vào trong TopBar.' },
    dont: { many: 'Không nhồi nhiều nút: trên điện thoại không đủ chỗ.' },
  },
  a11y: {
    landmarks: 'Một header có vùng điều hướng được đặt tên. Trang hiện tại được đánh dấu, và dấu gạch chéo không bị đọc ở trình duyệt hỗ trợ.',
    touch: 'Trên màn hình cảm ứng, các liên kết cao ít nhất --os-touch (44px).',
  },
  examples: {
    bar: 'Thanh trên cùng',
  },
  previews: {
    bar: '<TopBar brand={{ label: <Logo />, href: \'#home\' }} crumbsLabel="Vị trí trang" crumbs={[{ label: \'Dự án\', href: \'#projects\' }, { label: \'Task OS\', href: \'#task-os\' }]}><Button variant="primary">Tạo công việc</Button></TopBar>',
  },
} satisfies Translation<typeof english>
