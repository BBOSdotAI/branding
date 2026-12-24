import type { Translation } from '../doc-types.ts'
import type { doc as english } from './artifact-row.doc.ts'

export const doc = {
  description: 'Một file do agent làm ra: tên, người làm và phiên bản. Cả hàng là một liên kết. Đặt các hàng trong ArtifactList.',
  props: {
    name: 'Tên file.',
    author: 'Agent hoặc người làm ra phiên bản này.',
    version: 'Phiên bản nào của file.',
    href: 'Nơi mở file.',
    render: 'Liên kết của router, ví dụ <Link href="/artifacts/9" />. Nó nhận hình thức và nội dung.',
    icon: 'Một svg có sẵn kích thước, đứng đầu hàng.',
    versionLabel: 'Chữ của bạn cho phiên bản.',
    openLabel: 'Chữ của bạn ở cuối hàng.',
  },
  guidelines: {
    do: { list: 'Đặt các hàng trong ArtifactList.' },
    dont: { actions: 'Không đặt nút trong hàng: cả hàng là một liên kết.' },
  },
  a11y: {
    link: 'Hàng được đọc thành một liên kết gồm tên file, người làm và phiên bản. Nó cao ít nhất --os-touch (44px).',
  },
  examples: {
    list: 'Danh sách file',
  },
  previews: {
    list: '<ArtifactList><ArtifactRow name="Phân tích thị trường.pdf" author="Research Agent" version="1.2" versionLabel="Phiên bản" openLabel="Mở" href="#a1" /><ArtifactRow name="Bài đăng tuần 52.docx" author="Content Agent" version={3} versionLabel="Phiên bản" openLabel="Mở" href="#a2" /></ArtifactList>',
  },
} satisfies Translation<typeof english>
