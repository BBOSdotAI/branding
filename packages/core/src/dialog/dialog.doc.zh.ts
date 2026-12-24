import type { Translation } from '../doc-types.ts'
import type { doc as english } from './dialog.doc.ts'

export const doc = {
  description: '在难以撤销的操作前再次确认，或容纳一个简短的表单。',
  props: {
    title: '为屏幕阅读器命名对话框，因此必填。',
    description: '标题下方的一句话，说明将要发生什么。',
    trigger: '打开对话框的按钮，关闭后焦点回到它。',
    actions: '底部的一行按钮。其中放一个 DialogClose。',
    container: '对话框挂载的位置，用于只对页面一部分应用主题。传 ref，不要传 ref.current。',
    open: '控制对话框是否打开。',
    defaultOpen: '首次渲染时即打开。',
    onOpenChange: '对话框请求打开或关闭时调用。',
    initialFocus: '对话框打开时获得焦点的元素。',
    finalFocus: '对话框关闭时获得焦点的元素。',
  },
  guidelines: {
    do: {
      say: '按钮按结果命名，例如“退回”，而不是“确定”。',
      close: '始终提供一个什么都不做就关闭的按钮。',
    },
    dont: {
      noise: '只供阅读的消息不要用对话框：请使用轻提示。',
      long: '不要把长表单放进对话框：请单独做一个页面。',
    },
  },
  a11y: {
    keyboard: '打开时焦点保持在对话框内，Escape 关闭，焦点回到触发按钮。',
    press: '点击外部不会关闭，已输入的内容不会丢失。',
  },
  examples: {
    reject: '询问原因',
  },
  previews: {
    reject: '<Dialog title="拒绝任务" description="任务会回到“进行中”。" trigger={<Button>拒绝</Button>} actions={<><Button variant="primary">退回</Button><DialogClose render={<Button variant="ghost" />}>取消</DialogClose></>}><input aria-label="理由" /></Dialog>',
  },
} satisfies Translation<typeof english>
