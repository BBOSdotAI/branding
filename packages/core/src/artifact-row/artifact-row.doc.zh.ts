import type { Translation } from '../doc-types.ts'
import type { doc as english } from './artifact-row.doc.ts'

export const doc = {
  description: 'Agent 生成的文件：名称、作者和版本。整行是一个链接。把各行放在 ArtifactList 中。',
  props: {
    name: '文件名。',
    author: '生成这一版本的 Agent 或人员。',
    version: '文件的版本。',
    href: '打开文件的地址。',
    render: '路由库的链接，例如 <Link href="/artifacts/9" />。它获得外观和内容。',
    icon: '自带尺寸的 svg，位于行首。',
    versionLabel: '“版本”的自定义文字。',
    openLabel: '行尾的自定义文字。',
  },
  guidelines: {
    do: { list: '把各行放在 ArtifactList 中。' },
    dont: { actions: '不要在行内放按钮：整行就是一个链接。' },
  },
  a11y: {
    link: '整行作为一个链接朗读，包含文件名、作者和版本。高度至少为 --os-touch（44px）。',
  },
  examples: {
    list: '文件列表',
  },
  previews: {
    list: '<ArtifactList><ArtifactRow name="市场分析.pdf" author="Research Agent" version="1.2" versionLabel="版本" openLabel="打开" href="#a1" /><ArtifactRow name="第 52 周帖子.docx" author="Content Agent" version={3} versionLabel="版本" openLabel="打开" href="#a2" /></ArtifactList>',
  },
} satisfies Translation<typeof english>
