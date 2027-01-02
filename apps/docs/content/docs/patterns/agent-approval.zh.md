<!-- en: 836d545d -->
Agent 在做难以撤销的事，或需要自己没有的权限之前，会先询问。由人阅读请求、查看准备好的内容，然后决定一次。请在上面选择服务器的答复，再点击 Approve 或 Reject。

## 说明四项信息

[ApprovalCard](/library/component/approval-card) 为每一项提供一个 prop。四项都来自你的服务器，绝不使用 Agent 在浏览器中写的文字。

| 信息 | 对应的 prop | 示例 |
|---|---|---|
| 将会发生什么 | `action` | 向公司主页发布 12 篇帖子 |
| 谁提出请求 | `requestedBy` | 发布 Agent |
| 需要的权限 | `permission` | 在 Facebook 上发帖 |
| 请求何时失效 | `expires` | 今天 17:00 |

`action` 要写得单看这一句就能判断：一个动词、一个数量和一个位置。“运行任务”的信息太少，无法据此决定。

## 展示准备好的内容

把它完整地放进卡片：将要发送的文字、将要更改的数值表格，或由文件组成的 [ArtifactList](/library/component/artifact-row)。它属于屏幕上显示的那个版本。

内容加载完成之前，不要传入 `onApprove` 和 `onReject`。这时卡片没有按钮，没有人会在看到内容之前做决定。Agent 写的文字按纯文本显示，绝不当作 HTML。

## 发送一个决定

卡片会发送用户所看到内容的 id 和版本。服务器接受时不返回任何内容；拒绝时返回要显示的信息：

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (response.status === 409) return 'This request has changed. Load it again before you decide.'
  if (!response.ok) return 'You may not decide on this request.'
}
```

- 在得到答复之前，两个按钮都保持锁定。
- 拒绝时会在对话框中要求填写理由。Agent 会收到这条理由。
- 服务器接受后，传入新的 `status` 和 `decidedBy`；如果是拒绝，还要传入 `reason`。

## 答复迟到或被拒绝时

| 发生了什么 | 用户看到什么 |
|---|---|
| 服务器拒绝了旧版本 | 你的信息，卡片中换成新版本供重新阅读 |
| 请求已过期 | `status="expired"`，没有按钮 |
| 别人先做了决定 | 他们的决定，显示在 `status` 和 `decidedBy` 中 |
| 服务器没有答复 | `labels.error` 中的文字，两个按钮恢复可用 |

谁可以批准、请求是否已过期、版本是否为当前版本，都由服务器判断。卡片只负责显示。

## 不止一个请求时

在列表中，除选中的卡片外，给其他卡片都传入 `primary={false}`，这样只有一个按钮突出。在手机上，用 [DenseList](/library/component/dense-list) 逐个打开请求，读起来更快。

屏幕阅读器会播报新的状态，拒绝信息会作为警告读出，被锁定的按钮仍保留焦点。需要来回修改的文档请用 [ReviewTrail](/library/component/review-trail)。需要完整页面时，从 [Agent 审批](/library/screen/agent-approval)开始。
