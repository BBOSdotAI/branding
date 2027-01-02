import type { Translation } from '../doc-types.ts'
import type { doc as english } from './button-link.doc.ts'

export const doc = {
  description: '外观像按钮的链接，用于跳转到其他页面。',
  props: {
    variant: '链接的突出程度。',
    size: '高 28、36 或 44px。在触摸屏上每种尺寸至少 44px。',
    href: '链接指向的地址。未传入 render 时必须提供。',
    render: '路由库的链接，例如 <Link href="/tasks" />。它获得外观、文字和其他属性。它自己的 className 会保留；两者都给出的其他属性以 ButtonLink 为准。',
  },
  guidelines: {
    do: {
      router: '把路由库的链接传给 render，页面就不会重新加载。',
    },
    dont: {
      action: '页面上的操作不要用它：请使用 Button。',
      disabled: '不要禁用链接。没有可去的地方时就不要显示它。',
    },
  },
  a11y: {
    link: '它按链接朗读和操作：按 Enter 打开，也可以在新标签页中打开。',
    touch: '在触摸屏上链接高度至少为 --os-touch（44px），即使主题设置了更矮的控件。',
  },
  examples: {
    link: '按钮样式的链接',
    render: '使用路由链接',
  },
  previews: {
    link: '<ButtonLink href="#tasks">查看任务</ButtonLink>',
    render: '<ButtonLink variant="primary" render={<a href="#new" />}>创建任务</ButtonLink>',
  },
} satisfies Translation<typeof english>
