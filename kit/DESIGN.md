---
version: alpha
name: 88OS
description: Dark, monochrome product system. Colour only carries status, agent state and priority.
colors:
  primary: "#ffffff"
  black: "#000000"
  bg: "#080808"
  surface: "#151515"
  surface-raised: "#252525"
  text: "#ffffff"
  muted: "#a3a3a3"
  border: "#303030"
  border-strong: "#737373"
  status-backlog: "#8c8c8c"
  status-todo: "#e5e5e5"
  status-progress: "#3b82f6"
  status-review: "#a78bfa"
  status-done: "#22c55e"
  status-blocked: "#ef4444"
  priority-p0: "#ff5c5c"
  priority-p1: "#f59e0b"
  priority-p2: "#a3a3a3"
  priority-p3: "#8c8c8c"
typography:
  h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  mono:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
spacing:
  1: 4px
  2: 8px
  4: 16px
  6: 24px
  8: 32px
  12: 48px
  16: 64px
motion:
  fast:
    duration: 120ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  base:
    duration: 200ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  slow:
    duration: 320ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    height: 36px
  button-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    height: 36px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "{spacing.4}"
  supporting-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.ui}"
  chip:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    typography: "{typography.small}"
    rounded: "{rounded.sm}"
---

# 88OS

## Overview

88OS is an operating system for work run by people and AI agents. The look is intelligent, precise, calm, systematic and scalable: black and white, thin lines, plenty of space, a field of dots as the brand signal.

Workflow for every UI task:

1. Read this file.
2. For a whole page, start from the closest file in `templates/`. For a part, copy the markup of the closest example in `components/`.
3. Use only the tokens, classes and components in this folder. Never invent a colour, radius, font or effect. Ask when something is missing.
4. Run `node 88os/check-brand.mjs` and fix every error before you report the work as done.

| File | Use |
|---|---|
| `@tokens.css` | Every value, as `--os-*` variables. Load it first. |
| `@88os.css` | The `os-*` component classes. Load it after `tokens.css`. |
| `@shadcn.css` | Maps shadcn/ui to the tokens and adds classes such as `bg-os-surface`. Tailwind v4 only. |
| `@particle-field.js` | The dot field on a `<canvas>`. ES module, no dependency. |
| `@scroll-motion.js` | GSAP helpers for marketing pages. |
| `@logo-mark.svg` | The dot mark in white, for images. `@logo-mark-inverse.svg` is black, for light backgrounds. |
| `patterns/` | Six pixel patterns, drawn with `os-pattern`. The meanings are in the section Shapes. |
| `@check-brand.mjs` | Finds brand errors. Run it on the whole project. |
| `@agents-snippet.md` | Paste into the project's `AGENTS.md` or `CLAUDE.md`. |

This folder is a copy named `88os/` at the project root (in a static site, the folder that is served). Do not edit files in it; change the brand kit and copy it again.

In a project with shadcn/ui, one command installs this folder and the React components, and changes the main CSS file. The project needs a `components.json`: without one, run `npx shadcn@4.24.1 init` first. Then run one of these:

```
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os.json --yes --overwrite       # main CSS file in app/ or src/
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os-src.json --yes --overwrite   # main CSS file in src/app/
```

Keep both flags: without them the command can change nothing and still exit with success. It overwrites only the kit's own files and the font and radius lines in the CSS. If `components.json` sets a Tailwind `prefix`, empty it for this command and restore it afterwards, or the CLI renames the `os-*` classes in the components. To update, commit the project, delete `88os/` and `components/88os/`, and run the same command. `node 88os/check-brand.mjs` prints the installed version.

Set up plain HTML, in `<head>`, before the page's own CSS:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap">
<link rel="stylesheet" href="88os/tokens.css">
<link rel="stylesheet" href="88os/88os.css">
```

Set up Next.js with shadcn/ui and Tailwind v4. The install command writes this CSS. Check that it is there; if it is missing, run the command again with both flags. Add it yourself only when you copied the folder by hand:

```css
/* globals.css, after the existing @import lines; use ../../88os/ when it is in src/app */
@import "../88os/tokens.css";
@import "../88os/88os.css";
@import "../88os/shadcn.css";

/* in its existing "@theme inline" block: replace the lines with these names */
--font-sans: var(--os-font-sans);
--font-mono: var(--os-font-mono);
--font-display: var(--os-font-display);
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 8px;
--radius-xl: 8px;
--radius-2xl: 8px;
--radius-3xl: 8px;
--radius-4xl: 8px;
```

The command does not touch the root layout. Change it yourself:

```tsx
// layout.tsx: the font variables and "dark" go on <html>, not on <body>
const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
<html className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
```

Vite: in `index.html`, put `class="dark"` on `<html>` and load the fonts with the Google Fonts `<link>` above.

## Colors

- 90–95% of every screen is black, white and grey. Status, agent state and priority are the only colour. There is no accent colour and no light theme.
- `bg` is the page, `surface` is a card, popover or kanban column, `surface-raised` is a highlighted row or a chip. A task card is `bg` with a border.
- `text` is primary text and the primary button. `muted` is supporting text.
- `border` divides areas. `border-strong` outlines inputs and secondary buttons, because it must be visible.
- Contrast is at least 4.5:1 for text and 3:1 for dots and control outlines.
- Status is always a coloured dot plus a text label, never colour alone. The label is `text` or `muted`; status colours are not text colours.

| Status | Token | `data-status` | Meaning |
|---|---|---|---|
| Backlog | `status-backlog` | `backlog` | Not scheduled |
| To Do | `status-todo` | `todo` | Ready to start |
| In Progress | `status-progress` | `progress` | Being worked on |
| In Review | `status-review` | `review` | Waiting for approval |
| Completed | `status-done` | `done` | Approved |
| Blocked | `status-blocked` | `blocked` | Cannot continue |

| Priority | Token | `data-priority` | Meaning |
|---|---|---|---|
| P0 Critical | `priority-p0` | `p0` | Handle now |
| P1 High | `priority-p1` | `p1` | Do first |
| P2 Normal | `priority-p2` | `p2` | Usual order |
| P3 Low | `priority-p3` | `p3` | Can wait |

- Priority is not status: P0 is about impact, Blocked means work cannot continue, Overdue means the due date has passed. Show Overdue as its own text signal next to the date.
- Colour the priority label, a thin border or an icon. Never fill a whole card with red.
- `priority-p0` is also the colour of error text and destructive actions. Nothing else gets a colour, not even KPI changes.
- Charts use white and greys. Tell series apart with labels, line style or shade.

Agent state is what an agent is doing now. It is not task status, and these seven are the only ones. Write `<span class="os-agent-state" data-state="running">Running</span>`, or put `data-state` on an `os-node` in a diagram. The dot uses a status token; only Running pulses.

| Agent state | `data-state` | Dot | Meaning |
|---|---|---|---|
| Idle | `idle` | `backlog` | Nothing to do |
| Running | `running` | `progress` | Working now |
| Waiting | `waiting` | `todo` | Waits for input, a tool or another agent |
| Approval required | `approval` | `review` | Asks a person before it acts |
| Done | `done` | `done` | The run finished; nobody has approved the work yet |
| Failed | `failed` | `blocked` | The run stopped with an error |
| Offline | `offline` | `backlog` | Cannot be reached |

- A finished run is "Done", never "Completed": its task goes to In Review, and only an admin sets Completed.

## Typography

- Plus Jakarta Sans is for H1 and H2 only, weight 500–700. Inter is for everything else, weight 400–600. IBM Plex Mono is for technical text: task IDs, codes, timestamps, counts, and the small uppercase labels above a block (`os-eyebrow`).
- H1 is 48px (32px on mobile) with -2% tracking. In product screens the page title is an `<h1>` at the H2 size: `font-size: var(--os-size-h2)`. H2 is 30px (24px on mobile). Body is 14–16px with line height 1.5.
- Numbers are Inter with `font-variant-numeric: tabular-nums`, except in the mono text above.
- All three fonts must load their Vietnamese subset. No thin weights in tables.

## Layout

- Spacing follows an 8px grid, with 4px for tight gaps. Use the `--os-space-*` tokens.
- Touch targets are at least 44px on touch screens. Controls are 36px high with a mouse.
- Layouts work from 360px wide with no sideways page scroll. Wide tables and boards scroll inside their own container.
- Page columns: 4 on a phone, 8 from 640px, 12 from 1024px, 16 from 1920px. `os-grid` wraps on its own and does not need them.
- One primary button per screen area.
- KPIs must be readable without colour. Show the number first, then the change.

## Elevation & Depth

Depth comes from the step `bg` → `surface` → `surface-raised` and a 1px border. No drop shadows, no strong glow, no glass blur.

## Shapes

- Corners are 8px, or 4px for small parts such as chips. Buttons are 8px, not pills. Only dots and avatars are round. In Tailwind, `rounded-sm` is 4px and every larger size is 8px.
- Borders are 1px.
- Icons are Lucide, line 1.5–2px: `lucide-react` in React, inline SVG in HTML. No emoji as icons, except in Telegram messages.
- Photos are neutral, clean and low in saturation.

Icons: one name for each meaning. These are `lucide-react` names; in HTML, inline the SVG of the same icon. For a meaning that is not here, any Lucide icon will do. Use a Radix icon only when Lucide has none.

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

Agent role is a polygon on the agent card, always next to the role in words. The sides never change with the state.

| Agent role | `data-role` | Sides | Meaning |
|---|---|---|---|
| Atomic | `atomic` | 3 | Does one action |
| Task | `task` | 4 | Finishes one task |
| Specialist | `specialist` | 5 | Works in one field |
| Workflow | `workflow` | 6 | Runs a fixed series of steps |
| Orchestrator | `orchestrator` | 8 | Gives work to other agents |

Logo:

- Use `<span class="os-logo">88OS</span>`. `font-size` sets the size and `color` sets the colour of the mark and the letters. Examples are in `components/logo.html`.
- Keep clear space of at least the height of the "8" around the wordmark.
- Keep the proportions and high contrast: light on dark, or dark on light.
- No bent letters, no gradient, no glow, no coloured outline. Do not redraw it or build a replacement from other fonts or dots.

Pixel patterns are static art for a cover, a slide or a section divider. Each one has one meaning, so choose by what the page says, not by how it looks:

| Pattern | `data-pattern` | Stands for | Use it for |
|---|---|---|---|
| Matrix | `matrix` | Structure | Data and systems in order |
| Field | `field` | Intelligence | AI, knowledge, signals |
| Dither | `dither` | Computation | Processing and automation |
| Orbital | `orbital` | Orchestration | One agent that directs other agents |
| Radial | `radial` | Distribution | One source that goes out to many channels |
| Cluster | `cluster` | Collaboration | People and agents that work as one group |

- Use `<div class="os-pattern" data-pattern="matrix" aria-hidden="true"></div>`. `width` sets the size (320px when you set none) and `color` sets the colour: white, or black on a light background.
- Particles or a pattern, never both on one screen. A hero, a loading state and an empty state use particles. A cover, a slide or a section divider may use either one.
- At most one pattern per screen, beside the text and never behind it. It does not move, and it is not the logo, an icon or a status.

## Motion & Micro-interaction

- Motion explains a change of state; it never decorates. Product UI uses CSS transitions with `--os-duration-*` and `--os-ease`. Name the properties; never `transition: all`.
- `fast` is hover and press, `base` is menus and toasts, `slow` is dialogs and panels.
- Everything must respect `prefers-reduced-motion`. The duration tokens become 0ms on their own; scripted motion must handle it.
- Particles are the system signal. Use them for a hero, a loading state or an empty state, one canvas per screen. Transitions take 600–1600ms, ease-in-out; with reduced motion they are one static frame. Never behind dense data, and never in place of a product image or real data.
- In a workflow diagram, `data-state="running"` on a connector `<path>` sends dots along it. Use it only on the step that is running.
- GSAP is for marketing pages only: the hero entrance and the reveal on scroll. No other scroll effects, no pinning, no parallax.

| `data-particle` | Use it for |
|---|---|
| `wave` | Hero, the default |
| `attract` | Intake: tasks or data coming in |
| `disperse` | Growth and scale |
| `orbit` | Continuous processing |
| `sphere` | The Fabric Core, and waiting for agents |

A canvas stays empty until this runs. Put it at the end of `<body>`, give the canvas a CSS size unless it sits directly in `os-hero` or `os-empty`, and call `initParticleFields()` again after you insert a canvas later:

```html
<script type="module">
  import { initParticleFields } from './88os/particle-field.js'
  initParticleFields() // every <canvas data-particle>
</script>
```

On a marketing page, mark up the hero as in `components/motion.html` and add this. Without GSAP the content is simply there, so never hide it with CSS. A `data-reveal` group stays empty until it is scrolled into view, also in a full-page screenshot:

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js" integrity="sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f" crossorigin="anonymous"></script>
<script type="module">
  import { heroEntrance, revealOnScroll } from './88os/scroll-motion.js'
  if (window.gsap) {
    heroEntrance(gsap) // elements with data-enter
    revealOnScroll(gsap) // children of data-reveal
  }
</script>
```

Modules, the logo and the patterns need a server; they do not load from `file://`. To look at a static page, run `npx serve@14.2.8 -l tcp://127.0.0.1:4888 .`.

React: use `<ParticleCanvas mode="wave" />` from `components/88os/`; a new `mode` morphs. For a plain `<canvas data-particle>` call `useEffect(() => initParticleFields(ref.current!), [])` on its parent. For the GSAP helpers run `npm install gsap @gsap/react` and call them in a client component. Each returns its cleanup function:

```tsx
useGSAP(() => heroEntrance(gsap, ref.current!), { scope: ref })
useGSAP(() => revealOnScroll(gsap, ref.current!), { scope: ref })
```

Without React, keep the field to change the mode with a morph: `const field = createParticleField(canvas, { mode: 'attract' })`, then `field.setMode('orbit')` and `field.destroy()` when it leaves the page. GSAP is free, but its licence forbids use in no-code animation builders that compete with Webflow.

## Voice & Content Strategy

- Write one language on a screen and in a bot message: the language of the project's own copy. The `lang="en"` that a starter such as create-next-app writes and text copied from this kit do not count as its copy. When there is no copy yet, or when it mixes languages, ask which language to use. If you cannot ask, use English when there is no copy, and the language of the descriptions and errors when it is mixed. In a project with several locales, each locale has one language.
- This kit is in English. When the project uses another language, translate all text that a person reads, also the labels quoted in this file: status, agent state, agent role, priority, buttons, "Example data". Only names and technical terms stay English: 88OS, "Intelligence in Motion", Agent, MCP, P0–P3. Never translate class names or `data-*` values. "Done" (a finished run) and "Completed" (an approved task) need two different words.
- In React, pass the translated text as `labels`, a `…Label` prop, `unit` or `detail`, or as the children of `StatusBadge` and `PriorityTag`. Set `lang` on `<html>`.
- The brand line is "Intelligence in Motion". Do not write another tagline.
- Buttons start with a verb and use sentence case: "Create task", "View details".
- Short and concrete. An error says what happened and what to do next: "Could not save the task. Check your connection and try again."
- Label sample numbers "Example data". Never present invented figures as real.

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

Telegram Mini App: start from `templates/telegram-mini-app.html`, which loads `https://telegram.org/js/telegram-web-app.js`, sets Telegram's bars to `bg` and leaves room for the safe area. Verify `initData` on the server. Never grant access from `initDataUnsafe`.

## Components

Each file holds examples. Copy only what is inside `<section data-example>`, not the section itself; its `data-use` says when to use it.

| File | Use it for |
|---|---|
| `@components/logo.html` | Logo, small logo, mark only, logo on light |
| `@components/patterns.html` | The six pixel patterns, and a section title with a pattern |
| `@components/motion.html` | Particle hero, reveal on scroll |
| `@components/buttons.html` | Actions: primary, default, ghost, danger, icon, loading |
| `@components/forms.html` | Inputs, errors, select, textarea, checkbox, radio |
| `@components/badges.html` | Status, priority, overdue, neutral tags |
| `@components/cards.html` | Task card, KPI tile, content card |
| `@components/data.html` | Table, dense list, kanban board, line chart |
| `@components/overlays.html` | Dialog, toast, command palette |
| `@components/navigation.html` | Top bar, tabs, app dock |
| `@components/fabric.html` | Agent nodes and workflow diagrams |
| `@components/agents.html` | Agent card, task progress, failed run, approval card, cloud computer card, artifact row |
| `@components/states.html` | Empty, loading, waiting for agents, agent state and error |

Templates are complete pages. Links such as `#task-031`, buttons and forms in them are placeholders: connect each one or remove it. Where a page has a function marked `Connect`, replace its body with a call to your server and keep the rest: it already locks the button, shows the error and keeps what the person typed. `fetch` does not throw on 401 or 500: check `response.ok`. Give it a time limit with `AbortSignal.timeout()`, because the page waits for the answer.

| File | Size | Use it for |
|---|---|---|
| `@templates/landing-hero.html` | Responsive | Marketing page: particle hero, workflow, three points |
| `@templates/task-dashboard.html` | Responsive | Overview: KPIs, chart, table |
| `@templates/kanban-board.html` | Responsive | Board with a create dialog |
| `@templates/login.html` | Responsive | Sign-in: email and password, Google, wrong password |
| `@templates/settings-form.html` | Responsive | Long form: groups, validation, save bar, danger area |
| `@templates/ai-chat.html` | Responsive | Chat with an agent: state, file, task and progress in the answers |
| `@templates/agent-approval.html` | Responsive | Requests from agents: the selected one, the ones that wait, the decided ones |
| `@templates/telegram-mini-app.html` | 360–430px wide | Task list inside Telegram |
| `@templates/social-cover.html` | 1080 × 1350 | Social post image |
| `@templates/pitch-slide.html` | 1920 × 1080 | One slide with an agent diagram |

- Plain HTML: copy the file next to the `88os/` folder and change every `../` to `./88os/`. Keep the `./`: without it the script imports fail.
- Next.js: keep the structure and the `os-*` classes, but take buttons, inputs and dialogs from shadcn/ui. Move the rules in `<style>` to your global CSS: a CSS Module would rename the `os-*` classes in them. Write the `<script>` again as React state and event handlers. The layout already loads fonts and CSS; export the title as `metadata`, and `theme-color` and `viewport-fit=cover` as `viewport` (`themeColor`, `viewportFit`). Load Telegram's script in the root layout with `<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />`, or it arrives after the effect that needs it.
- Replace the example data, or keep the label "Example data".
- Images and slides are laid out at half size and doubled with `zoom: 2`, so the tokens stay the same and text stays readable. Another format works the same way. With the page served, export the PNG at its exact size: `npx playwright@1.66.1 screenshot --channel=chrome --viewport-size=1080,1350 --wait-for-timeout=1500 http://127.0.0.1:4888/social-cover.html cover.png`.

React components, installed in `components/88os/`. They render the `os-*` classes, so everything above applies. Never edit them; an update replaces them. When the folder is missing, run the install command at the top of this file, or use the markup in `components/*.html`:

| Component | Use |
|---|---|
| `<BrandLogo />` | Logo; `markOnly` for the dots alone |
| `<ParticleCanvas mode="wave" />` | Particles in `os-hero` or `os-empty` |
| `<StatusBadge status="progress" />` | Status; `as="h2"` in a board column header |
| `<PriorityTag priority="p1" />` | Priority. Text inside it or a `StatusBadge` replaces the English label |
| `<KpiTile label="Open tasks" value={128} change="+8 vs last week" />` | KPI, inside `os-grid` |
| `<TaskCard taskId="TASK-031" priority="p0" owner="@member" due="Due today" status="progress"><Link href="/tasks/31">MCP Sync Server</Link></TaskCard>` | Task card; the link is the title. `priorityLabel` and `statusLabel` replace the English labels |
| `<AgentNode name="Research Agent" state="running" />` | Agent or step in a diagram; `detail` replaces the small line, so keep the state in it: "Failed · 2 min ago" |
| `<AgentCard name={<Link href="/agents/7">Research Agent</Link>} agentRole="specialist" state="running" />` | Agent in a list, inside `os-grid`; the link covers the card. In a diagram use `AgentNode` |
| `<TaskProgress title="Competitor report" done={3} total={5} />` | Steps that are really finished |
| `<ApprovalCard requestId="r12" revision={7} action="Publish 12 posts" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" onApprove={approve} onReject={reject}>{content}</ApprovalCard>` | A request that needs a person. `content` is what the agent prepared; the card shows it above the buttons, with a heading. `approve(requestId, revision)` and `reject(requestId, revision, reason)` return the text to show when the server refuses, or nothing when it accepts; then refresh `status`. `fetch` does not throw on 403 or 409: check `response.ok`. Leave both out for a person who may not decide. `status`, `decidedBy` and `reason` show the decision; `primary={false}` on every card in a list but the selected one |
| `<CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={null} />` | Use of a machine in percent; `null` shows "n/a" |
| `<ArtifactRow name="Market Intelligence.pdf" author="Research Agent" version="1.2" href="/artifacts/9" as={Link} />` | File an agent made, inside `<ul className="os-list">` |
| `<AppDock>` | Three to five links with `os-icon` icons |

Rules for components:

- React: use shadcn/ui for primitives such as button, input, dialog and tabs. Use the components in `components/88os/`, and `os-*` classes for the other 88OS parts: hero, content card, dense list, kanban board, line chart, top bar, workflow diagram, empty and loading states. Do not build a second set of either. `<Button variant="outline">` is the secondary button (`os-btn`).
- Plain HTML: use the `os-*` classes for everything. Lay out with `os-row`, `os-stack` and `os-grid`; other layout CSS is yours, written with the tokens.
- Tabs and the command palette are layout only: wire their behaviour, including arrow keys, in the project. Hide a toast after about 5 seconds with `hidePopover()`.
- `os-flow` goes inside `os-fabric`, which decides when the diagram stacks.
- A task card shows ID, title, owner, priority, due date and status. A board has a column for every status in use, Blocked included. On a board the column header shows the status, so the card leaves it out. A list of one person's own tasks leaves out the owner.
- An approval card says what will happen, who asks, the permission it needs and when it expires. All four come from the server, never from text the agent wrote in the browser. Approve and Reject send the revision on screen, and the server refuses an old one, an expired one and a person who may not decide.
- What the agent prepared goes inside the card, above the buttons, in full and under a heading that says so: the text it will send, a table of the values it will change, or an `os-list` of files. Load it from the server for the revision on screen. Show it as text, never as HTML, and keep its line breaks (`white-space: pre-wrap`). It adds to the four facts and never replaces one. Until it has loaded, leave out the buttons; in React, leave out `onApprove` and `onReject`.
- Reject needs a reason. After a click both buttons are locked until the server answers; an error is shown and unlocks them. In a list only the selected card has a primary button.
- A failed run says what stopped it, what is done and what is left, then offers "Try again". The button sends the id of the run and is locked until the server answers; an error is shown and unlocks it. The server starts a run again only once, checks what was really finished, and does only the rest.
- Progress and usage bars show real numbers only. For an unknown value leave the `<meter>` out and write "n/a": an empty bar reads as 0.
- Design every state: default, hover, focus, disabled, loading, empty and error. Keyboard focus is always visible.
- Interactive elements use `cursor: pointer`; disabled ones use `not-allowed`.
- Load a project's old CSS inside a layer, or it overrides this kit: `@import "legacy.css" layer(base)`.

Accessibility. The target is WCAG 2.2 AA; this list is what to test, not a claim that a page complies:

- Everything works with the keyboard alone, in a logical order, and a sticky bar or dialog never hides the focused element.
- Every control has a name: a visible label, or `aria-label` on an icon button. An error is text next to its field, linked with `aria-describedby`.
- Text can grow to 200% and the page can zoom to 400% with nothing lost. That view is 320px wide, narrower than the 360px you design for.
- What can be dragged can also be moved with a button or a menu.
- A change that does not move focus is announced: `role="status"`, or `role="alert"` for an error.
- Sign-in allows paste and password managers.

## Do's and Don'ts

| Do | Don't |
|---|---|
| `color: var(--os-muted)` or `text-os-muted` | Hex values, `text-white`, `bg-zinc-900`, `bg-blue-500` |
| Dot plus label for status | A coloured dot alone, or a coloured card |
| Flat surfaces and 1px borders | Gradients, glow, `backdrop-blur`, `shadow-lg` |
| 4px and 8px corners | Pill buttons, 16px cards |
| Empty space and one clear action | Several primary buttons side by side |
| Particles in a hero or empty state | Particles behind a table or a board |

`theme-color` and Telegram's colour functions, such as `setHeaderColor`, need a hex colour, not `var()`. In the meta tag write the hex value of `bg`; in a script read it with `getComputedStyle`, as `templates/telegram-mini-app.html` does.

If an exception is truly needed (a partner's logo colour), ask first, then mark the line with `os-allow: <reason>`.
