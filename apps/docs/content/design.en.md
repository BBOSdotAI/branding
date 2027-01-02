# 88OS

## Overview

88OS is an operating system for work run by people and AI agents. The look is clean, precise and calm: black and white, grey tiles, round buttons, plenty of space, a field of dots as the brand signal.

Workflow for every UI task:

1. Read this file.
2. Find the component that does the job under Component reference, and start from its example.
3. Use only the components of `@88os/core` and the `--os-*` variables. Never invent a colour, radius, font or effect. Ask when something is missing.
4. Before you report the work as done, check the page with the keyboard alone and at 320px wide.

`@88os/core` is a React 19 library: `npm install @88os/core`. An application imports its styles once and loads the two fonts; this is the root layout of Next.js:

```tsx
import '@88os/core/base.css' // optional: the background, text and focus of the page
import '@88os/core/styles.css'
import { IBM_Plex_Mono, Inter } from 'next/font/google'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
// <html lang="en" className={`${sans.variable} ${mono.variable}`}>
```

Without Next.js, load Inter and IBM Plex Mono with a Google Fonts link. A theme is a CSS file that sets `--os-*` variables on `:root`.

## Colors

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- 90–95% of every screen is black, white and grey. Status, agent state and priority have colours of their own, and a project may choose one accent. The default theme is dark; `data-theme="light"` on `<html>`, or on a part of the page, takes the light one.
- `bg` is the page. `tile` is a quiet block on it, such as a kanban column or a piece of code. `surface` lies on top: a card, a task card, a popover. `surface-raised` is the fill of a secondary button, a chip or a highlighted row. `selected` is the thumb behind the chosen tab.
- `text` is primary text and `muted` is supporting text.
- `accent` is the one colour of a project: the primary button, what is chosen or in progress, the keyboard focus, the line of a chart, the particles. `on-accent` is the text on it. Until a theme sets it, it is the colour of the text. Never use it for a status, and never add a second one.
- `border` divides rows and areas. `border-strong` is a quote's line and the text of what is locked.
- An input is a patch of `field` without an outline, and a checkbox one of `mark`. A line around it comes only with the keyboard focus, in `ring`, or when the person asks for more contrast. So an input always has a visible label.
- Contrast is at least 4.5:1 for text and 3:1 for dots and the focus ring.
- Status is always a coloured dot plus a text label, never colour alone. The label is `text` or `muted`; status colours are not text colours.

| Status | Token | `status` | Meaning |
|---|---|---|---|
| Backlog | `status-backlog` | `backlog` | Not scheduled |
| To Do | `status-todo` | `todo` | Ready to start |
| In Progress | `status-progress` | `progress` | Being worked on |
| In Review | `status-review` | `review` | Waiting for approval |
| Completed | `status-done` | `done` | Approved |
| Blocked | `status-blocked` | `blocked` | Cannot continue |

| Priority | Token | `priority` | Meaning |
|---|---|---|---|
| P0 Critical | `priority-p0` | `p0` | Handle now |
| P1 High | `priority-p1` | `p1` | Do first |
| P2 Normal | `priority-p2` | `p2` | Usual order |
| P3 Low | `priority-p3` | `p3` | Can wait |

- Priority is not status: P0 is about impact, Blocked means work cannot continue, Overdue means the due date has passed. Show Overdue as its own text signal next to the date.
- Colour the priority label, a thin border or an icon. Never fill a whole card with red.
- `danger` is the colour of error text and destructive actions. It is the same as `priority-p0` until a theme changes it. A KPI change has no colour, up or down.
- The line of a chart takes `accent`. Tell several series apart with labels, line style or shade, not with more colours.

Agent state is what an agent or one of its runs is doing. It is not task status, and these nine are the only ones. Write `<AgentStatus state="running" />`, or pass `state` to an `AgentNode` in a diagram. The dot uses a status token; only Running pulses.

| Agent state | `state` | Dot | Meaning |
|---|---|---|---|
| Idle | `idle` | `backlog` | Nothing to do |
| Queued | `queued` | `todo` | A run that has not started yet |
| Running | `running` | `progress` | Working now |
| Waiting | `waiting` | `todo` | Waits for input, a tool or another agent |
| Approval required | `approval` | `review` | Asks a person before it acts |
| Done | `done` | `done` | The run finished; nobody has approved the work yet |
| Failed | `failed` | `blocked` | The run stopped with an error |
| Cancelled | `cancelled` | `backlog` | A person or a rule stopped the run before it finished; not an error |
| Offline | `offline` | `backlog` | Cannot be reached |

- A run shows Queued, Running, Waiting, Approval required, Done, Failed or Cancelled; Idle and Offline describe an agent, never a run. A finished run is "Done", never "Completed": its task goes to In Review, and only an admin sets Completed.

## Typography

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Inter is for everything, headings included, weight 400–600. A heading is 500. IBM Plex Mono is for technical text: task IDs and codes, the small uppercase labels above a block, and small meta such as the time of a chat message or the count beside a column heading. Dates, times and amounts in a table or a sentence are Inter.
- H1 takes `size-h1` and H2 takes `size-h2`, both set tight with `tracking-h1`. `size-display` is for the one headline of a landing page. The three are smaller on a phone by themselves. In product screens the page title is an `<h1>` at the H2 size: `font-size: var(--os-size-h2)`. Body is 14–16px with line height 1.5.
- Numbers are Inter with `font-variant-numeric: tabular-nums`, except in the mono text above.
- Both fonts must load their Vietnamese subset. No thin weights in tables.

## Layout

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Spacing follows an 8px grid, with 4px for tight gaps. Use the `--os-space-*` tokens.
- Touch targets are at least 44px on touch screens. Controls are 36px high with a mouse.
- Layouts work from 360px wide with no sideways page scroll. Wide tables and boards scroll inside their own container.
- In a wide table, put the column that names the row first and pass `pinFirst` to `Table`, so that it stays while the rest scrolls.
- A page starts with `<PageHeader>`: its `h1`, a small note or the actions, and the filters of the page.
- Page columns: 4 on a phone, 8 from 640px, 12 from 1024px, 16 from 1920px.
- One primary button per screen area.
- KPIs must be readable without colour. Show the number first, then the change.

A page is one centred column. The templates use these values:

```css
.page {
  box-sizing: border-box;
  width: min(100%, 1184px); /* dashboards, boards and lists; 992px for forms, 800px for a chat */
  margin: 0 auto;
  padding: var(--os-space-8);
}

@media (max-width: 640px) {
  .page { padding: var(--os-space-6) var(--os-space-4); }
}
```

## Elevation & Depth

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Depth comes from fills: a `tile` lies in the page, a `surface` lies on it.
- There are two shadows: `shadow-card` around a card, `shadow-overlay` around what opens over the page. Each draws a thin edge too, so such a part has no border. Never write a shadow of your own.
- No gradient, no glow, no glass blur.
- Forced colours drop fills and shadows. Give a block of your own `border: var(--os-stroke) solid transparent`: it is not seen before that, and shows then.

## Shapes

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Buttons, badges, tags and tabs are pills: `radius-full`. Cards, tiles and popups take `radius`. Inputs, and small parts inside a card, take `radius-sm`. Dialogs take `radius-lg`.
- Borders are 1px.

Agent role is a polygon on the agent card, always next to the role in words. The sides never change with the state.

| Agent role | `agentRole` | Sides | Meaning |
|---|---|---|---|
| Atomic | `atomic` | 3 | Does one action |
| Task | `task` | 4 | Finishes one task |
| Specialist | `specialist` | 5 | Works in one field |
| Workflow | `workflow` | 6 | Runs a fixed series of steps |
| Orchestrator | `orchestrator` | 8 | Gives work to other agents |

## Icons

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Icons are Lucide, line 1.5–2px, from `lucide-react`. No emoji as icons, except in Telegram messages.

Icons: one name for each meaning. These are `lucide-react` names. For a meaning that is not here, any Lucide icon will do. Use a Radix icon only when Lucide has none.

| Meaning | Icon |
|---|---|
| Create, add | `Plus` |
| Edit, write | `Pen` |
| Run, start | `Play` |
| Search | `Search` |
| Close, dismiss | `X` |
| Continue, go to | `ArrowRight` |
| Finished step, selected | `Check` |
| Step in progress | `CircleDashed` |
| Success, approved | `CircleCheck` |
| Rejected, refused | `CircleX` |
| Warning, error, failure | `TriangleAlert` |
| Permission needed, locked | `Lock` |
| Trigger, automation | `Zap` |
| Notifications | `Bell` |
| Time, expired | `Clock` |
| File, artifact | `FileText` |
| Cloud computer | `Cloud` |
| Inbox, nothing here yet | `Inbox` |
| Home | `House` |
| Tasks | `ListChecks` |
| Team, people | `Users` |

## Logo & Patterns

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- Photos are neutral, clean and low in saturation.

Logo:

- Use `<Logo />`. `font-size` sets the size and `color` sets the colour of the mark and the letters.
- Keep clear space of at least the height of the "8" around the wordmark.
- Keep the proportions and high contrast: light on dark, or dark on light.
- No bent letters, no gradient, no glow, no coloured outline. Do not redraw it or build a replacement from other fonts or dots.

Pixel patterns are static art for a cover, a slide or a section divider. Each one has one meaning, so choose by what the page says, not by how it looks:

| Pattern | `name` | Stands for | Use it for |
|---|---|---|---|
| Matrix | `matrix` | Structure | Data and systems in order |
| Field | `field` | Intelligence | AI, knowledge, signals |
| Dither | `dither` | Computation | Processing and automation |
| Orbital | `orbital` | Orchestration | One agent that directs other agents |
| Radial | `radial` | Distribution | One source that goes out to many channels |
| Cluster | `cluster` | Collaboration | People and agents that work as one group |

- Use `<Pattern name="matrix" />`. `width` sets the size (320px when you set none) and `color` sets the colour: white, or black on a light background.
- Particles or a pattern, never both on one screen. A hero, a loading state and an empty state may use particles, not a pattern. A cover, a slide or a section divider may use either one.
- At most one pattern per screen, beside the text and never behind it. It does not move, and it is not the logo, an icon or a status.

## Motion & Micro-interaction

This section is temporary: the look is not final. Use the `--os-*` variables, so that a new foundation needs no change in your code.

- In product UI motion explains a change of state; it never decorates. Use CSS transitions with `--os-duration-*` and a curve of the tokens. Name the properties; never `transition: all`.
- `fast` is hover, press and what closes. `base` is what opens: menus and popovers. `slow` is a bar that grows and a part that comes in. `morph` is a shape that turns into another: a popup, a dialog, a toast, a switch, a thumb that slides to another place.
- `ease-open` is for what opens, `ease-morph` for a thumb or a switch, `ease-out` for what else moves, `ease-bounce` for a small mark that arrives, such as a check, and `ease` for a change of colour.
- What opens is slower than what closes. A popup starts with the place and the size of the button that opened it. When a shape moves, the edge in front is quick and the edge behind is slow. What is chosen never looks the same as what the pointer is on.
- Everything must respect `prefers-reduced-motion`: the end is there at once, and everything still works. `fast`, `base`, `slow` and `morph` become 0ms on their own; a loop and scripted motion must handle it.
- Particles are the system signal. A hero, a loading state or an empty state may use them, one canvas per screen; a long page may have more, if no two are seen at once. An empty state needs neither particles nor an icon. Never behind dense data, and never in place of a product image or real data.
- Particles move for as long as they are on screen, so give people a button that sets `paused`. With reduced motion they are one still frame.
- In a `Workflow` diagram, dots run along the line to an agent whose state is running. Show only the states the agents are really in.
- Marketing pages may reveal blocks on scroll with `<Reveal>`, and may tie an effect to the scrolling when the page says everything without it. Product screens have no scroll effects.

Use `<ParticleCanvas shape="sphere" />`; a new `shape` morphs. With a shape, `state` shows what a voice agent is doing: `idle`, `listening`, `thinking` or `speaking`. Say it in words beside the canvas too.

| `shape` | Use it for |
|---|---|
| `sphere` | Hero, a voice agent, and waiting for agents |
| `ring`, `wave`, `galaxy`, `helix`, `cube` | Hero or cover. They have no meaning of their own: choose by the look |
| `matrix`, `field`, `dither`, `orbital`, `radial`, `cluster` | The meaning of the pattern with the same name |
| A function | A figure of your own |

Without a `shape`, `mode` chooses one of the five quieter movements from before: `wave` for a hero, `attract` for intake, `disperse` for growth, `orbit` for processing, `sphere` for waiting.

## Voice & Content Strategy

- Write one language on a screen and in a bot message: the language of the project's own copy. The `lang="en"` that a starter such as create-next-app writes and text copied from an example do not count as its copy. When there is no copy yet, or when it mixes languages, ask which language to use. If you cannot ask, use English when there is no copy, and the language of the descriptions and errors when it is mixed. In a project with several locales, each locale has one language.
- The package writes English by itself. When the project uses another language, translate all text that a person reads, also the labels quoted in this file: status, agent state, agent role, priority, buttons, "Example data". Only names and technical terms stay English: 88OS, "Intelligence in Motion", Agent, MCP, P0–P3. "Done" (a finished run) and "Completed" (an approved task) need two different words.
- Pass the translated text as `labels`, a `…Label` prop, `unit`, or as the children of `StatusBadge`, `PriorityTag` and `AgentStatus`. Set `lang` on `<html>`.
- The brand line is "Intelligence in Motion". Do not write another tagline.
- Buttons start with a verb and use sentence case: "Create task", "View details".
- Short and concrete. An error says what happened and what to do next: "Could not save the task. Check your connection and try again."
- Label sample numbers "Example data". Never present invented figures as real.
- Format dates, times and money with `Intl` in the locale of the copy (`en-GB` for English); never join the parts by hand.
- A date reads `22 Dec`, with the year when it is not this year. Times use the 24-hour clock. Name the time zone when readers may be in different ones.
- A date without a time, such as the due date `2026-12-22`, is a calendar day: format it with `timeZone: 'UTC'`, or west of Greenwich it shows the day before.
- A past time under 24 hours old may be relative ("5 minutes ago", `Intl.RelativeTimeFormat`). After that, show the date.
- What has never happened reads "Never", such as the last sign-in of a new member. What has not happened yet says so in words ("Not started"). "n/a" is only for what is not known.
- Money always carries its currency, taken from the data: never assume one or convert it. In a table the column is numeric.
- An amount above zero and below the smallest unit of its currency reads `< US$0.01` (as `en-GB` writes it), not `US$0.00`. An unknown value is "n/a", never 0.

Task workflow: the member finishes → In Review → an admin approves → Completed. A rejected task goes back to In Progress with a reason. A member never sets Completed directly.

Telegram bot messages:

- Emoji + label + task ID + one main action. Other actions are secondary.
- Status: ⚫ Backlog, ⚪ To Do, 🔵 In Progress, 🟣 In Review, 🟢 Completed, 🔴 Blocked. Priority: 🔺 P0, 🔸 P1; P2 and P3 are text only.
- Send with `parse_mode: HTML` and escape `<`, `>` and `&` in every dynamic value.

```
🔵 <b>In Progress</b> · <code>TASK-031</code>
MCP Sync Server
🔺 P0 Critical · @member · Due today
```

Telegram Mini App: set Telegram's bars to `bg`, leave room for the safe area, and verify `initData` on the server. Never grant access from `initDataUnsafe`.

## Components

- Use the components of `@88os/core` before you build your own, and do not add another component library for what the package has. Never copy and change one; a theme changes its `--os-*` variables.
- `<Button variant="primary">` is the main action; without `variant` a button is secondary.
- Lay out with your own CSS and the tokens. The package has no layout helpers.
- `Tabs`, `Dialog`, `Popover`, `Menu` and `CommandPalette` bring their keyboard behaviour, and a toast goes away by itself.
- A `Switch` acts at once; a `Checkbox` waits for Save. A `Tooltip` only adds to what is on screen: nobody sees it on a touch screen.
- A task card shows ID, title, owner, priority, due date and status. A board has a column for every status in use, Blocked included. On a board the column header shows the status, so the card leaves it out. A list of one person's own tasks leaves out the owner.
- An approval card says what will happen, who asks, the permission it needs and when it expires. All four come from the server, never from text the agent wrote in the browser. Approve and Reject send the revision on screen, and the server refuses an old one, an expired one and a person who may not decide.
- What the agent prepared goes inside the card, above the buttons, in full: the text it will send, a table of the values it will change, or an `ArtifactList` of files. Load it from the server for the revision on screen. Show it as text, never as HTML, and keep its line breaks (`white-space: pre-wrap`). It adds to the four facts and never replaces one. Until it has loaded, leave out `onApprove` and `onReject`.
- Reject needs a reason. After a click both buttons are locked until the server answers; an error is shown and unlocks them. In a list only the selected card has a primary button.
- In a list, a failed run shows its state only. The run's own view says what stopped it, what is done and what is left, then offers "Try again". The button sends the id of the run and is locked until the server answers; an error is shown and unlocks it. The server starts a run again only once, checks what was really finished, and does only the rest.
- Progress and usage bars show real numbers only. For an unknown value pass `null`: an empty bar reads as 0.
- Design every state: default, hover, focus, disabled, loading, empty and error. Keyboard focus is always visible.
- A list with a filter has four states besides its rows. Loading: a `Skeleton`. Error: an `EmptyState` with `role="alert"` and "Try again". Nothing yet: an `EmptyState` with the action that creates the first one, or, when this screen cannot create one, with what makes one appear and no action. No match: the `empty` content of the `Table` says so, the filter stays on screen and one action clears it.
- Interactive elements use `cursor: pointer`; disabled ones use `not-allowed`.
- Load a project's old CSS inside a layer, or it overrides the components: `@import "legacy.css" layer(base)`.

## Accessibility

The target is WCAG 2.2 AA; this list is what to test, not a claim that a page complies:

- Everything works with the keyboard alone, in a logical order, and a sticky bar or dialog never hides the focused element.
- Every control has a name: a visible label, or `aria-label` on an icon button. An error is text next to its field, linked with `aria-describedby`.
- Text can grow to 200% and the page can zoom to 400% with nothing lost. That view is 320px wide, narrower than the 360px you design for.
- What can be dragged can also be moved with a button or a menu.
- A change that does not move focus is announced: `role="status"`, or `role="alert"` for an error.
- Sign-in allows paste and password managers.

## Do's and Don'ts

| Do | Don't |
|---|---|
| `color: var(--os-muted)` | Hex values, named colours and other palettes |
| Dot plus label for status | A coloured dot alone, or a coloured card |
| Fills, and the two shadow tokens | Gradients, glow, blur and shadows of your own |
| The corners of the `radius` tokens | Square buttons, and corners of your own |
| One accent, through `--os-accent` | An accent as a status, or a second accent |
| Empty space and one clear action | Several primary buttons side by side |
| Particles in a hero or empty state | Particles behind a table or a board |

`theme-color` and Telegram's colour functions, such as `setHeaderColor`, need a hex colour, not `var()`. In the meta tag write the hex value of `bg`; in a script read it with `getComputedStyle`.

If an exception is truly needed (a partner's logo colour), ask first.
