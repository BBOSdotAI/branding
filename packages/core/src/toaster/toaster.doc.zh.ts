import type { Translation } from '../doc-types.ts'
import type { doc as english } from './toaster.doc.ts'

export const doc = {
  description: '告知某件事刚刚完成。在页面上放置一次 <Toaster />，然后在客户端代码中调用 toast({ title, description })。',
  props: {
    dismissLabel: '关闭通知按钮上的自定义文字。',
    label: '为通知区域命名的自定义文字。',
    container: '通知添加到的位置，当主题只设置在页面某一部分时使用。传入 ref，而不是 ref.current。',
  },
  guidelines: {
    do: { first: '把 Toaster 放在布局中、页面内容之前：在它出现在页面上之前添加的通知会丢失。' },
    dont: {
      errors: '不要用短暂通知来提示需要处理的错误：它会自动消失。',
      twice: '不要在一个页面上放两个 Toaster：每条通知会显示两次。',
    },
  },
  a11y: {
    announced: '通知会以礼貌方式朗读，不会抢占焦点。',
    keyboard: 'F6 跳到通知区域，Tab 到达关闭按钮，Escape 关闭当前获得焦点的通知。',
    time: '通知在 5 秒后消失，指针或焦点停在其上时除外。最多同时显示 3 条。',
  },
  examples: {
    saved: '保存之后',
  },
  previews: {
    saved: '<><Toaster dismissLabel="关闭" label="通知" /><Button onClick={() => toast({ title: \'任务已创建\', description: \'TASK-043 在“待规划”中。\' })}>创建任务</Button></>',
  },
} satisfies Translation<typeof english>
