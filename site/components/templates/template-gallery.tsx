'use client'

import { useState } from 'react'
import { CopyButton } from '@/components/copy-button'
import { FileLinkButton } from '@/components/link-button'
import { TemplatePreview } from '@/components/templates/template-preview'
import { ToggleButtons } from '@/components/toggle-buttons'
import { CATEGORIES, TEMPLATES } from '@/lib/templates'

export function TemplateGallery() {
  const [filter, setFilter] = useState('All')
  const shows = (category: string) => filter === 'All' || filter === category
  const total = TEMPLATES.filter(({ category }) => shows(category)).length

  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <ToggleButtons label="Filter templates" names={['All', ...CATEGORIES]} value={filter} onChange={setFilter} />
        <p className="os-muted os-text-ui" role="status">{total} {total === 1 ? 'template' : 'templates'}</p>
      </div>
      <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
        {TEMPLATES.map(({ name, title, category, use, width, height }) => {
          const src = `/kit/templates/${name}.html`
          return (
            // Hidden and not removed, so a page that has loaded does not load again.
            <li key={name} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-os-border" hidden={!shows(category)}>
              <TemplatePreview src={src} title={title} width={width} height={height} />
              <div className="grid flex-1 content-between gap-4 bg-os-surface p-4">
                <div className="grid gap-1">
                  <p className="os-eyebrow">{category}</p>
                  <h2 className="font-sans text-(length:--os-size-body)">{title}</h2>
                  <p className="os-muted os-text-ui">{use}</p>
                </div>
                <div className="os-row">
                  <FileLinkButton variant="outline" href={src} target="_blank" aria-label={`Open page ${title}`}>Open page</FileLinkButton>
                  <CopyButton src={src} label="Copy HTML" name={`of ${title}`} />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
