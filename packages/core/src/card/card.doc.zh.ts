import type { Translation } from '../doc-types.ts'
import type { doc as english } from './card.doc.ts'

export const doc = {
  description: '独立底色上的一块内容：标题、描述、内容和操作。',
  props: {
    title: '卡片的标题。',
    titleAs: '标题级别。外观保持不变。',
    status: '位于标题上方，例如一个 AgentStatus。',
    description: '标题下方简短的浅色文字。',
    actions: '卡片底部的按钮和链接行。',
    as: '卡片使用的元素。',
  },
  guidelines: {
    do: {
      oneThing: '一张卡片只放一件事，最多一个突出的操作。',
      level: '设置 titleAs，让页面的标题层级依次排列。',
    },
    dont: {
      nest: '不要在卡片里再放卡片。',
      red: '不要把整张卡片填成红色：给标签、细边框或图标上色。',
    },
  },
  a11y: {
    article: '卡片是一个 article。设为 as="div" 时它没有自己的角色。',
  },
  examples: {
    content: '内容卡片',
  },
  previews: {
    content: '<Card title="AgentOS" description="在一个地方下达指令，Agent 在背后的云端运行。" actions={<ButtonLink href="#agentos">查看详情</ButtonLink>} />',
  },
} satisfies Translation<typeof english>
