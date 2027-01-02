import type { Translation } from '../doc-types.ts'
import type { doc as english } from './button.doc.ts'

export const doc = {
  description: '用户可以执行的操作。',
  props: {
    variant: '操作的突出程度。Danger 用于无法撤销的操作。',
    size: '高 28、36 或 44px。在触摸屏上每种尺寸至少 44px。',
    loading: '显示旋转图标并忽略点击。按钮保留焦点。',
    iconOnly: '只有图标的圆形按钮，必须提供 aria-label。',
    'aria-label': '按钮没有文字时的名称。',
  },
  guidelines: {
    do: {
      onePrimary: '每个区域最多一个主按钮。',
      verb: '按钮文字以动词开头，例如“创建任务”。',
    },
    dont: {
      navigate: '不要用按钮跳转到其他页面：请使用链接。',
      secondClick: '请求进行时不要禁用按钮：请使用 loading。',
    },
  },
  a11y: {
    name: '每个按钮都有名称：按钮文字，或图标按钮上的 aria-label。',
    touch: '在触摸屏上按钮高度至少为 --os-touch（44px），即使主题设置了更矮的控件。',
  },
  examples: {
    variants: '按钮样式',
    sizes: '尺寸',
    loading: '请求进行时',
    icon: '仅图标',
  },
  previews: {
    variants: '<><Button variant="primary">创建任务</Button><Button>查看详情</Button><Button variant="outline">分享</Button><Button variant="ghost">取消</Button><Button variant="danger">删除</Button></>',
    sizes: '<><Button size="sm">小</Button><Button>中</Button><Button size="lg">大</Button></>',
    loading: '<Button variant="primary" loading>正在保存</Button>',
    icon: '<Button iconOnly aria-label="关闭">×</Button>',
  },
} satisfies Translation<typeof english>
