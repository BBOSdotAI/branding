import type { Translation } from '../doc-types.ts'
import type { doc as english } from './approval-card.doc.ts'

export const doc = {
  description: 'Agent 在行动前征求人的同意。卡片显示将要做什么、谁提出、需要的权限和有效期，并且只发送一个决定。',
  props: {
    requestId: '请求。卡片切换到另一个请求再切回时，锁定状态和错误仍跟随原请求。',
    revision: '屏幕上的版本。它随决定一起发送，服务器必须拒绝旧版本。',
    action: 'Agent 将要做什么。',
    requestedBy: '哪个 Agent 提出。',
    permission: '需要的权限。',
    expires: '请求有效到何时，用文字表示。',
    status: '只有待处理的请求才有按钮。',
    decidedBy: '谁在何时做出决定。',
    reason: '拒绝原因。',
    primary: '列表中除选中的卡片外都设为 false。',
    icon: '决定旁的 svg，自带尺寸，对屏幕阅读器隐藏。',
    labels: '替换卡片和拒绝对话框中的全部英文文字。',
    titleAs: '标题级别。外观不变。',
    container: '当主题只设在页面的一部分时，拒绝对话框添加到哪里。',
    onApprove: '发送批准。服务器拒绝时返回要显示的消息，接受时不返回内容。调用 redirect 的 Server Action 视为已接受。',
    onReject: '同 onApprove，并带上用户输入的原因。',
  },
  guidelines: {
    do: {
      server: '服务器要检查此人有权决定、请求未过期且尚无决定、revision 是当前版本。卡片只有留在页面上时才能保持锁定。',
      refresh: '服务器接受后传入新的 status：在 status 或 revision 改变之前卡片保持锁定。',
      errors: '请求被拒绝时返回消息：fetch 遇到 403 或 409 不会抛出异常。既不是消息也不为空的返回值会显示为失败。',
    },
    dont: {
      trust: '不要用 Agent 在浏览器中写的文字填充 action、requestedBy、permission 或 expires。',
      early: '在 Agent 准备的内容加载完之前不要传入 onApprove 或 onReject：否则人会在没看到内容时做决定。',
      server: '在 Server Component 中，处理函数只能是 Server Action。',
    },
  },
  a11y: {
    status: '状态位于 status 区域，新的决定会被朗读。',
    locked: '服务器响应期间按钮仍可聚焦，并标记为不可用。',
    error: '服务器的拒绝以 alert 朗读。',
  },
  examples: {
    pending: '等待决定',
    rejected: '过去的决定',
  },
} satisfies Translation<typeof english>
