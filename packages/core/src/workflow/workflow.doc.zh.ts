import type { Translation } from '../doc-types.ts'
import type { doc as english } from './workflow.doc.ts'

export const doc = {
  description: '一个触发器、几个同时工作的智能体、一个结果，用线连接。在狭窄处纵向堆叠。',
  props: {
    label: '为屏幕阅读器命名图表，因此为必填。',
    start: '启动流程的事项。属性与 AgentNode 相同。',
    agents: '并排的智能体。通向运行中智能体的线上有移动的圆点。',
    end: '产出的结果。',
  },
  guidelines: {
    do: { short: '名称保持简短，使图表易读。' },
    dont: { graph: '它只有一种形状。需要多个阶段或自由连线时请用图表工具，不要把几个并排拼接。' },
  },
  a11y: {
    order: '屏幕阅读器依次朗读起点、智能体列表、结果；连线会被跳过。',
    motion: '当用户要求减少动画时，圆点与闪动会停止。',
  },
  examples: {
    leads: '线索受理',
  },
  previews: {
    leads: '<Workflow label="线索接收" start={{ name: \'触发器\', detail: \'新线索\' }} agents={[{ name: \'Research Agent\', state: \'done\', stateLabel: \'已结束\' }, { name: \'Content Agent\', state: \'running\', stateLabel: \'运行中\' }, { name: \'Publish Agent\', state: \'idle\', stateLabel: \'空闲\' }]} end={{ name: \'报告\', detail: \'Telegram\' }} />',
  },
} satisfies Translation<typeof english>
