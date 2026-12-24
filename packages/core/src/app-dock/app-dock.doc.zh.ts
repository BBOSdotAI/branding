import type { Translation } from '../doc-types.ts'
import type { doc as english } from './app-dock.doc.ts'

export const doc = {
  description: '通往 3 到 5 个主要区域的链接，每个由图标和一个词组成。位置由项目决定，通常固定在屏幕底部。',
  props: {
    items: '各个目的地。icon 是自带尺寸的 svg，一般为 20px，对屏幕阅读器隐藏。current 标记当前所在页面。render 接收路由器的链接。',
    label: '为导航命名的文字，可换成你的语言。',
  },
  guidelines: {
    do: { few: '保持 3 到 5 个目的地，每个用一个短词。' },
    dont: { actions: '不要把“新建”这类操作放进 dock：它的条目只通向目的地。' },
  },
  a11y: {
    current: '当前位置对屏幕阅读器有标记，在强制颜色模式下加下划线。',
    target: '每个条目至少 72px 宽、56px 高。',
  },
  examples: {
    dock: '应用栏',
  },
  previews: {
    dock: '<AppDock label="应用" items={[{ label: \'首页\', href: \'#home\', current: true, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg> }, { label: \'任务\', href: \'#tasks\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h14v14H5z" /></svg> }, { label: \'团队\', href: \'#team\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l8 16H4z" /></svg> }]} />',
  },
} satisfies Translation<typeof english>
