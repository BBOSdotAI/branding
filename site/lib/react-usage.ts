/** component: one of registry/, with its note from DESIGN.md. Without it, code is the shadcn/ui command. */
type Usage = { code: string, component?: string, note?: string }

/** Example slug to the component in registry/. */
const COMPONENTS: Record<string, string> = {
  logo: 'BrandLogo', 'small-logo': 'BrandLogo', 'mark-only': 'BrandLogo', 'logo-on-light': 'BrandLogo',
  'particle-hero': 'ParticleCanvas', 'waiting-for-agents': 'ParticleCanvas',
  status: 'StatusBadge', priority: 'PriorityTag', 'task-card': 'TaskCard', 'kpi-tile': 'KpiTile', 'app-dock': 'AppDock',
  'agent-node': 'AgentNode', 'agent-card': 'AgentCard', 'task-progress': 'TaskProgress',
  'approval-card': 'ApprovalCard', 'approval-approved': 'ApprovalCard', 'approval-rejected': 'ApprovalCard', 'approval-expired': 'ApprovalCard',
  'cloud-computer-card': 'CloudComputerCard', 'artifact-row': 'ArtifactRow',
}

/** Example slug to the shadcn/ui components that React uses in its place. */
const PRIMITIVES: Record<string, string> = {
  'button-variants': 'button', 'button-with-icon': 'button', 'button-states': 'button',
  'text-input': 'input', 'input-with-error': 'input', 'select-and-textarea': 'select textarea', 'checkbox-and-radio': 'checkbox radio-group',
  dialog: 'dialog', toast: 'sonner', 'command-palette': 'command', tabs: 'tabs',
}

/** Where the line in DESIGN.md does not build the example. */
const CODE: Record<string, string> = {
  logo: `<BrandLogo style={{ fontSize: 'var(--os-size-h1)' }} />`,
  'mark-only': `<BrandLogo markOnly style={{ fontSize: 'var(--os-size-h1)' }} />`,
  'logo-on-light': `<div className="rounded-lg bg-os-text p-8 text-os-black">
  <BrandLogo style={{ fontSize: 'var(--os-size-h1)' }} />
</div>`,
  'particle-hero': `<div className="os-hero">
  <ParticleCanvas mode="wave" />
  <h1>Intelligence in Motion</h1>
</div>`,
  'waiting-for-agents': `<div className="os-empty" role="status">
  <ParticleCanvas mode="sphere" />
  <h3>Agents are working</h3>
</div>`,
  'app-dock': `<AppDock>
  <Link href="/" aria-current="page"><House className="os-icon" aria-hidden />Home</Link>
</AppDock>`,
  'approval-approved': `<ApprovalCard requestId="r12" revision={7} action="Publish 12 posts to the company page"
  requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00"
  status="approved" decidedBy="@admin · 23 Dec 14:05" icon={<CircleCheck className="os-icon" aria-hidden />} />`,
  'approval-rejected': `<ApprovalCard requestId="r11" revision={2} action="Delete 340 old leads"
  requestedBy="Cleanup Agent" permission="Delete CRM records" expires="23 Dec 18:00"
  status="rejected" decidedBy="@admin · 23 Dec 09:40" reason="There is no backup yet." icon={<CircleX className="os-icon" aria-hidden />} />`,
  'approval-expired': `<ApprovalCard requestId="r10" revision={1} action="Send 80 renewal emails"
  requestedBy="Sales Agent" permission="Send email" expires="22 Dec 17:00"
  status="expired" icon={<Clock className="os-icon" aria-hidden />} />`,
}

/** What React uses in place of the markup of an example. An example that is missing here uses the same markup in React. */
export function reactUsage(design: string): Record<string, Usage> {
  const rows = [...design.matchAll(/^\| `(<(\w+).*?)` \| (.+) \|$/gm)]
  const [shadcn] = design.match(/shadcn@[\d.]+/)!
  const component = (slug: string, name: string) => {
    const [, code, , note] = rows.find(([, , found]) => found === name)!
    const file = name.replace(/\B[A-Z]/g, '-$&').toLowerCase()
    return { component: name, note, code: `import { ${name} } from '@/components/88os/${file}'\n\n${CODE[slug] ?? code}` }
  }
  return {
    ...Object.fromEntries(Object.entries(COMPONENTS).map(([slug, name]) => [slug, component(slug, name)])),
    ...Object.fromEntries(Object.entries(PRIMITIVES).map(([slug, primitive]) => [slug, { code: `npx ${shadcn} add ${primitive}` }])),
  }
}
