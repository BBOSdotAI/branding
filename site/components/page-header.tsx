import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, description }: { eyebrow?: ReactNode, title: string, description: string }) {
  return (
    <header className="grid gap-4">
      {eyebrow && <p className="os-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="os-muted max-w-prose">{description}</p>
    </header>
  )
}
