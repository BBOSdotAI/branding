An agent asks before it does something that is hard to undo, or that needs a permission it does not have. A person reads the request, sees what was prepared, and decides once. Choose an answer of the server above, then press Approve or Reject.

## Say four facts

[ApprovalCard](/library/component/approval-card) has a prop for each. All four come from your server, never from text that the agent wrote in the browser.

| Fact | Prop | Example |
|---|---|---|
| What will happen | `action` | Publish 12 posts to the company page |
| Who asks | `requestedBy` | Publish Agent |
| The permission it needs | `permission` | Post to Facebook |
| When the request ends | `expires` | Today 17:00 |

Write `action` so that it can be judged alone: a verb, a number and a place. "Run task" says too little to decide on.

## Show what was prepared

Put it inside the card, in full: the text that will be sent, a table of the values that change, or an [ArtifactList](/library/component/artifact-row) of files. It belongs to the revision on screen.

Until it has loaded, leave out `onApprove` and `onReject`. The card then has no buttons, and nobody decides without seeing it. Show the text of an agent as text, never as HTML.

## Send one decision

The card sends the id and the revision that the person saw. Return nothing when the server accepts, or the message to show when it refuses:

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (response.status === 409) return 'This request has changed. Load it again before you decide.'
  if (!response.ok) return 'You may not decide on this request.'
}
```

- Both buttons are locked until the answer is there.
- Reject asks for a reason in a dialog. The agent gets that reason.
- After the server accepts, pass the new `status` with `decidedBy`, and `reason` when it was rejected.

## When the answer is late or no

| What happened | What the person sees |
|---|---|
| The server refuses an old revision | Your message, with the new revision in the card to read again |
| The request has expired | `status="expired"`, without buttons |
| Somebody else decided first | Their decision, in `status` and `decidedBy` |
| The server does not answer | The words in `labels.error`, and both buttons work again |

The server decides who may approve, whether the request has expired and whether the revision is the current one. The card only shows it.

## More than one request

In a list, give `primary={false}` to every card but the selected one, so that one button stands out. On a phone, a [DenseList](/library/component/dense-list) that opens one request is faster to read.

The new state is announced to a screen reader, a refusal is read as an alert, and the locked buttons keep the focus. For a document that goes back and forth use [ReviewTrail](/library/component/review-trail). For a whole page start from [Agent approval](/library/screen/agent-approval).
