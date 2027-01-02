[Components](/library/component) are put together from primitives for one job. Some are parts of any product: the top bar, an empty state, a chart. Most are for work with agents and tasks: an approval, the state of a run, a task on a board. They are what makes a screen look like 88OS, and they come with rules about data, not only about looks.

## State comes from the server

A component shows the state it is given, and never invents one. An `AgentStatus` pulses only when the state is `running`, so pass `running` only when something runs.

```tsx
<AgentStatus state={run.state} />
```

Your server probably has its own names for states. Map them in one place: [Extending](/docs/customization/extending) has an example.

## A decision has a contract

[ApprovalCard](/library/component/approval-card) sends the id and the revision of what the person saw. Your function returns nothing when the server accepts, or the message to show when it refuses:

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (!response.ok) return 'This request has changed. Load it again before you decide.'
}
```

Every component that asks the server for something works like this: [ReviewTrail](/library/component/review-trail), [ToolCall](/library/component/tool-call) and [ChatComposer](/library/component/chat-composer) too.

The buttons are locked until the answer is there. Who may decide, whether the request has expired and whether the revision is the current one are questions for the server: a page can be old, or changed by hand.

## Unknown is not zero

Pass `null` for a value that is not known, such as the storage of a [CloudComputerCard](/library/component/cloud-computer-card) or a day of a [LineChart](/library/component/line-chart). The first says that it does not know, the second leaves a gap. In a [UsageMeter](/library/component/usage-meter), one unknown part makes the sum unknown too. A 0 would be read as a fact.

## Words and dates

Pass text that is ready to read. The components do not format dates, because only you know the language and the time zone. Only a `UsageMeter` writes numbers and money, in the `locale` and the currency that you give it. [Voice and content](/docs/foundations/voice) has the rules.

## Rules

These are the rules that are true for more than one component:

<!-- include: design components -->
