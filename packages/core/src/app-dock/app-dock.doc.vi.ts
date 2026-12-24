import type { Translation } from '../doc-types.ts'
import type { doc as english } from './app-dock.doc.ts'

export const doc = {
  description: 'Liên kết tới 3 đến 5 khu chính, mỗi cái một icon và một chữ. Dự án tự đặt vị trí, thường ghim ở đáy màn hình.',
  props: {
    items: 'Các nơi đến. icon là một svg có sẵn kích thước, thường 20px, ẩn với screen reader. current đánh dấu trang đang đứng. render nhận liên kết của router.',
    label: 'Chữ của bạn để đặt tên cho vùng điều hướng.',
  },
  guidelines: {
    do: { few: 'Giữ 3 đến 5 nơi, mỗi nơi một chữ ngắn.' },
    dont: { actions: 'Không đặt hành động như "Tạo mới" vào dock: các mục của nó dẫn đến một nơi.' },
  },
  a11y: {
    current: 'Nơi hiện tại được đánh dấu cho screen reader, và được gạch chân ở chế độ tương phản cao (forced colours).',
    target: 'Mỗi mục rộng ít nhất 72px và cao 56px.',
  },
  examples: {
    dock: 'Thanh ứng dụng',
  },
  previews: {
    dock: '<AppDock label="Ứng dụng" items={[{ label: \'Trang chủ\', href: \'#home\', current: true, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg> }, { label: \'Công việc\', href: \'#tasks\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h14v14H5z" /></svg> }, { label: \'Nhóm\', href: \'#team\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l8 16H4z" /></svg> }]} />',
  },
} satisfies Translation<typeof english>
