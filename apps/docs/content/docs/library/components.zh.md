<!-- en: 1834aa2f -->
[组件](/library/component)由基础控件组合而成，各做一件事。有些属于任何产品：顶栏、空状态、图表。大多数是为 Agent 和任务相关工作而做的：一次审批、一次运行的状态、看板上的一个任务。它们让界面具有 88OS 的特点，并且附带关于数据的规则，而不仅仅是外观。

## 状态来自服务器

组件显示它收到的状态，绝不自行编造。`AgentStatus` 只在状态为 `running` 时闪动，所以只有真正在运行时才传入 `running`。

```tsx
<AgentStatus state={run.state} />
```

你的服务器很可能有自己的状态名称。请在一处统一映射：[扩展](/docs/customization/extending)中有示例。

## 决定有约定

[ApprovalCard](/library/component/approval-card) 会发送用户所看到内容的 id 和版本。服务器接受时，你的函数不返回任何内容；拒绝时，返回要显示的信息：

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (!response.ok) return 'This request has changed. Load it again before you decide.'
}
```

所有向服务器发出请求的组件都是这样工作的，包括 [ReviewTrail](/library/component/review-trail)、[ToolCall](/library/component/tool-call) 和 [ChatComposer](/library/component/chat-composer)。

在得到答复之前，按钮保持锁定。谁可以决定、请求是否已过期、版本是否为当前版本，这些都由服务器判断：页面可能已经过时，也可能被手工改动。

## 未知不等于零

未知的值传入 `null`，例如 [CloudComputerCard](/library/component/cloud-computer-card) 的存储用量，或 [LineChart](/library/component/line-chart) 中的某一天。前者会说明该值未知，后者会留出空隙。在 [UsageMeter](/library/component/usage-meter) 中，只要有一部分未知，总数也就未知。写成 0 会被当作事实。

## 文字与日期

请传入可以直接阅读的文字。组件不会格式化日期，因为只有你知道语言和时区。只有 `UsageMeter` 会按照你传入的 `locale` 和币种书写数字和金额。规则见[语气与内容](/docs/foundations/voice)。

## 规则

以下规则适用于多个组件：

<!-- include: design components -->
