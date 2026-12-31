import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-node.doc.ts'

export const doc = {
  description: '以方框表示一个智能体或步骤：名称、第二行和表示状态的圆点。',
  props: {
    name: '智能体或步骤。',
    state: '添加圆点并用文字写出状态。只有 running 会闪动并带强调色边框。',
    stateLabel: '项目使用自己的语言时，状态的自定义文字。',
    detail: '位于第二行、状态之前，例如 "Telegram"。',
    icon: '自带尺寸的 svg，通常为 20px。',
  },
  guidelines: {
    do: { real: '显示智能体实际所处的状态。' },
    dont: { task: '不要用于任务：任务使用 status，用 StatusBadge 显示。' },
  },
  a11y: {
    color: '状态始终以文字写出，颜色绝不是唯一信号。',
    icon: '给图标加 aria-hidden：名称已经说明了它是什么。',
  },
  examples: {
    states: '各种状态',
    step: '没有状态的步骤',
  },
  previews: {
    states: '<div><AgentNode name="Research Agent" stateLabel="运行中" state="running" /> <AgentNode name="Review Agent" stateLabel="已结束" state="done" /></div>',
    step: '<AgentNode name="触发器" detail="新线索" />',
  },
} satisfies Translation<typeof english>
