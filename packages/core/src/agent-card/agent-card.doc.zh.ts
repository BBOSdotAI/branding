import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-card.doc.ts'

export const doc = {
  description: '列表中的一个 Agent：名称、角色和状态。图形的边数表示角色。',
  props: {
    name: '链接（此时覆盖整张卡片），或在没有可打开页面时使用纯文字。',
    agentRole: '决定图形和英文标签。',
    state: '以 AgentStatus 显示。',
    roleLabel: '角色的自定义文字。',
    stateLabel: '状态的自定义文字。',
    titleAs: '标题级别。外观不变。',
  },
  guidelines: {
    do: { link: '传入链接，例如 <Link href="/agents/7">。自己编写的链接组件必须把 className 传给 <a>。' },
    dont: { controls: '名称是链接时，不要在卡片里放按钮或其他链接：链接盖在它们上面。' },
  },
  a11y: {
    link: '带链接时整张卡片只有一个 Tab 停靠点，焦点框围住卡片。',
    shape: '屏幕阅读器会忽略图形：角色以文字写在旁边。',
  },
  examples: {
    linked: '有独立页面的 Agent',
    plain: '没有页面的 Agent',
  },
  previews: {
    linked: '<AgentCard name={<a href="#agent-3">Research Agent</a>} agentRole="specialist" roleLabel="专家" stateLabel="运行中" state="running" />',
    plain: '<AgentCard name="Lookup Agent" agentRole="atomic" roleLabel="原子" stateLabel="空闲" state="idle" />',
  },
} satisfies Translation<typeof english>
