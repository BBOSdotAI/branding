import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { ApprovalCard } from '@/components/88os/approval-card'

type Call = (string | number)[]

declare global {
  interface Window {
    show: (props?: Partial<Parameters<typeof ApprovalCard>[0]>) => void
    calls: Call[]
    answer: (message?: string) => void
    lose: () => void
  }
}

const root = createRoot(document.querySelector('main')!)
const request = { requestId: 'r12', revision: 7, action: 'Publish 12 posts', requestedBy: 'Publish Agent', permission: 'Post to Facebook', expires: '24 Dec 17:00' }

/** Stays open until the check calls window.answer or window.lose, as a slow server does. */
const send = (...call: Call) => new Promise<string | void>((resolve, reject) => {
  window.calls.push(call)
  window.answer = resolve
  window.lose = () => reject(new Error('offline'))
})

window.calls = []
window.show = (props) => flushSync(() => root.render(
  <ApprovalCard
    {...request}
    onApprove={(id, revision) => send('approve', id, revision)}
    onReject={(id, revision, reason) => send('reject', id, revision, reason)}
    {...props}
  >
    <p data-content="content">Text of the 12 posts</p>
  </ApprovalCard>,
))
window.show()
