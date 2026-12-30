import type { Translation } from '../doc-types.ts'
import type { doc as english } from './command-palette.doc.ts'

export const doc = {
  description: '用键盘搜索并运行命令，按 Ctrl K 或 ⌘K 打开。',
  props: {
    groups: '按标题分组的命令。每个 id 只使用一次。关键词用于查找命令，不会显示。快捷键仅用于显示：命令面板不会绑定它。',
    onSelect: '运行一个命令。此时面板已关闭，因此命令打开的内容会保留焦点。',
    open: '面板是否打开，当由项目保存该值时使用。',
    defaultOpen: '首次渲染时即打开。',
    onOpenChange: '面板请求打开或关闭时调用。',
    trigger: '打开面板的按钮，供不知道快捷键的人使用。',
    hotkey: 'Ctrl K 或 ⌘K 打开和关闭面板。它会占用浏览器的快捷键。',
    label: '为面板、搜索框和列表命名的自定义文字。',
    placeholder: '空搜索框中的自定义文字。',
    emptyLabel: '没有找到任何内容时的自定义文字。',
    closeLabel: '为屏幕上的 Esc 键命名的自定义文字，点击它会关闭面板。',
    container: '面板添加到的位置，当主题只设置在页面某一部分时使用。传入 ref，而不是 ref.current。',
  },
  guidelines: {
    do: {
      verbs: '按命令的作用命名："创建任务"。',
      button: '同时提供一个打开按钮：手机上没有 Ctrl K。',
    },
    dont: {
      only: '不要让命令面板成为完成某件事的唯一方式。',
      twice: '不要在一个页面上放两个启用快捷键的面板：无法确定快捷键会打开哪一个。',
    },
  },
  a11y: {
    keyboard: 'Ctrl K 或 ⌘K 打开面板，方向键移动，Enter 运行高亮的命令，Escape 关闭。焦点回到原来的位置。',
    search: '输入内容即可先按名称和详情、再按关键词查找命令，不区分大小写和声调。',
    once: '每个命令只运行一次：按住 Enter、在空搜索框中按空格以及输入法的 Enter 不会再触发任何操作。',
  },
  examples: {
    commands: '命令和任务',
  },
  previews: {
    commands: '<CommandPalette hotkey={false} label="命令" placeholder="搜索命令" emptyLabel="没有结果" closeLabel="关闭" trigger={<Button>搜索</Button>} groups={[{ label: \'操作\', items: [{ id: \'create\', label: \'创建任务\', shortcut: \'C\' }] }, { label: \'任务\', items: [{ id: \'task-031\', label: \'MCP Sync Server\', detail: \'TASK-031\' }] }]} onSelect={(id) => console.log(id)} />',
  },
} satisfies Translation<typeof english>
