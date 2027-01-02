A list is not only its rows. Before the data is there, when there is none, and when it did not arrive, the same place has to say so. Switch the list above through its states.

## Five states of one list

| State | What stands there | What it says |
|---|---|---|
| Loading | [`Skeleton`](/library/primitive/skeleton) | What is on its way |
| Nothing yet | [`EmptyState`](/library/component/empty-state) with an action | Why it is empty and how to add the first one |
| No match | The `empty` content of the [`Table`](/library/primitive/table) | That a filter hides the rows, and how to clear it |
| Error | `EmptyState` with `role="alert"` | What happened, whether data was lost, and "Try again" |
| Rows | The list | |

Keep them apart in your data. An empty list and a list that failed look the same when both are `[]`.

```tsx
type Tasks = { state: 'loading' } | { state: 'failed' } | { state: 'ready', rows: Task[] }
```

## Loading

- Put the `Skeleton` where the rows will be, so that the page does not jump. `lines` is how many bars it has.
- Its `label` says what is loading, for a screen reader: "Loading tasks".
- Do not use it while an agent works: nobody knows the shape of the result. Show the [RunTimeline](/library/component/run-timeline) with the steps that are finished.
- The heading and the filters of the page stay where they are. Only the list waits.

## Nothing yet

```tsx
<EmptyState title="No tasks yet" action={<Button variant="primary">Create task</Button>}>
  Create the first task, or send one to the Telegram bot.
</EmptyState>
```

When this screen cannot create one, say what makes one appear, and leave the action out. Do not show an empty state while the data is on its way.

## Error

Say it in the place of the content, and keep the rest of the page working. "Could not reach the server. Your data is safe." answers the first question a person has. The button asks again and shows the `Skeleton` while it waits.

An error that needs action is never a toast: a toast goes away by itself. What failed inside a form stays [in the form](/docs/patterns/forms).

## Unknown is not zero

A value that did not arrive is "n/a", and a bar without a value gets `null`. A 0 would be read as a fact. The rule is on [Components](/docs/components/components#unknown-is-not-zero).

The four states without rows are in [Run history](/library/screen/run-history), a page to copy.
