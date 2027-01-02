// The /primitives page of the consumer app: the sizes, and the controls that slide, open or filter.
export const PRIMITIVES_FILES = {
  'app/primitives/pages.tsx': `'use client'
import { Pagination } from '@88os/core/pagination'
import { useState } from 'react'
export function Pages() {
  const [page, setPage] = useState(8)
  return <Pagination page={page} count={24} onPageChange={setPage} />
}`,
  // A Server Component.
  'app/primitives/page.tsx': `import { Accordion, Badge, Breadcrumb, Button, Combobox, Input, Progress, SegmentedControl, Select, Slider, Tabs } from '@88os/core'
import Link from 'next/link'
import { Pages } from './pages'
const people = [{ value: 'lan', label: 'Lan Tran' }, { value: 'minh', label: 'Minh Le' }, { value: 'publish', label: 'Publish Agent' }, { value: 'old', label: 'Old Agent', disabled: true }]
const plans = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'A whole month' }]
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16, padding: 16, maxWidth: 480 }}>
      <div><Button size="sm">Small</Button><Button>Medium</Button><Button size="lg">Large</Button><Button variant="outline">Outline</Button></div>
      <Input label="Small" size="sm" /><Input label="Medium" /><Input label="Large" size="lg" />
      <Select label="Small list" size="sm"><option>One</option></Select>
      <form>
        <Input label="Budget" name="budget" defaultValue="35" end="USD" />
        <Combobox label="Owner" name="owner" hint="A person or an agent." placeholder="Type a name" options={people} />
        <Combobox label="Team" name="team" multiple defaultValue={['lan', 'minh']} options={people} />
        <Combobox label="Model" error="Choose one." options={people} />
        <SegmentedControl label="Plan" name="plan" options={plans} />
        <Slider label="Retries" name="retries" defaultValue={2} max={5} />
        <Slider label="Cost" defaultValue={[20, 65]} />
        <Slider label="Locked" defaultValue={40} disabled />
      </form>
      <Progress label="Uploading" value={64} /><Progress label="Starting" value={null} /><Progress label="Checking" look="ring" value={72} />
      <p><Badge>Draft</Badge><Badge tone="success">Live</Badge><Badge tone="warning">Soon</Badge><Badge tone="danger">Failed</Badge><Badge tone="running">Running</Badge><Badge tone="review">Review</Badge><Badge look="solid">New</Badge><Badge look="outline">Beta</Badge></p>
      <Breadcrumb items={[{ label: 'Forms', render: <Link href="/forms" /> }, { label: '…' }, { label: 'Primitives' }]} />
      <Pages />
      <Tabs look="line" label="Sections" tabs={[{ value: 'a', label: 'Overview', content: 'First' }, { value: 'b', label: 'Runs', content: 'Second' }]} />
      <Accordion items={[{ id: 'who', title: 'Who approves?', content: 'Only the admin.' }, { id: 'cost', title: 'What does it cost?', content: 'Each run shows its cost.' }]} />
  </div></main>
}`,
}
