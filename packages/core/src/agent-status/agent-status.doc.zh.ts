import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-status.doc.ts'

export const doc = {
  description: 'Agent 或它的一次运行此刻在做什么。它不是任务的状态。',
  props: {
    state: '决定圆点颜色和英文标签。只有 running 会闪动。',
  },
  guidelines: {
    do: { real: '显示 Agent 的真实状态。' },
    dont: { completed: '运行结束是 Done，不是 Completed：只有管理员能完成任务。' },
  },
  a11y: {
    color: '文字本身说明了状态，颜色不是唯一的提示。',
    motion: '当用户要求减弱动态效果时，闪动停止。',
  },
  examples: {
    all: 'Agent 状态',
    translated: '其他语言',
  },
  previews: {
    all: '<><AgentStatus state="idle">空闲</AgentStatus><AgentStatus state="running">运行中</AgentStatus><AgentStatus state="approval">待批准</AgentStatus><AgentStatus state="failed">失败</AgentStatus></>',
    translated: '<AgentStatus state="waiting">等待中</AgentStatus>',
  },
} satisfies Translation<typeof english>
