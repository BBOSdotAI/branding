import type { Translation } from '../doc-types.ts'
import type { doc as english } from './top-bar.doc.ts'

export const doc = {
  description: '每个页面的顶部：当前位置，以及一个通用操作。',
  props: {
    brand: '开头的名称：Logo 组件或文字。给了 href 或 render 就是链接；render 接收路由器的链接。',
    crumbs: '当前页面所在的位置，从最外层开始。最后一项是当前页面，在 640px 及以下的屏幕上只显示它。',
    crumbsLabel: '为面包屑命名的文字，可换成你的语言。',
  },
  guidelines: {
    do: { one: '在 TopBar 里放一个通用操作，或页面状态。' },
    dont: { many: '不要塞满按钮：手机上放不下。' },
  },
  a11y: {
    landmarks: '一个 header，内含带名称的导航。当前页面有标记，支持的浏览器不会朗读斜杠。',
    touch: '在触摸屏上，链接高度至少为 --os-touch（44px）。',
  },
  examples: {
    bar: '顶部栏',
  },
  previews: {
    bar: '<TopBar brand={{ label: <Logo />, href: \'#home\' }} crumbsLabel="当前位置" crumbs={[{ label: \'项目\', href: \'#projects\' }, { label: \'Task OS\', href: \'#task-os\' }]}><Button variant="primary">创建任务</Button></TopBar>',
  },
} satisfies Translation<typeof english>
