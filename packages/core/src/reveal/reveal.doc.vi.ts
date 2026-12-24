import type { Translation } from '../doc-types.ts'
import type { doc as english } from './reveal.doc.ts'

export const doc = {
  description: 'Các phần tử con lần lượt trồi lên: ngay khi đang trên màn hình, nếu không thì khi cuộn tới. Dùng cho trang giới thiệu.',
  props: {},
  guidelines: {
    do: { layout: 'Xếp bố cục cho các con bằng className hoặc style: mỗi con nằm trong một phần tử riêng.' },
    dont: { product: 'Không dùng bên trong sản phẩm, nơi chuyển động chỉ để giải thích một thay đổi trạng thái.' },
  },
  a11y: {
    reach: 'Nội dung chỉ bị giấu bằng opacity, nên bàn phím và trình đọc màn hình vẫn tới được, và khi nhận focus thì hiện ra.',
    motion: 'Khi giảm chuyển động hoặc khi in, mọi thứ hiện sẵn. Không có script thì nội dung vẫn xuất hiện.',
  },
  examples: {
    cards: 'Ba thẻ',
  },
  previews: {
    cards: '<Reveal style={{ display: \'grid\', gap: 16 }}><Card title="Giao việc">Giao việc cho người hoặc agent.</Card><Card title="Duyệt">Quản trị viên duyệt công việc.</Card><Card title="Báo cáo">Báo cáo gửi về Telegram.</Card></Reveal>',
  },
} satisfies Translation<typeof english>
