'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { CopyButton } from '@/components/copy-button'
import { FileLinkButton } from '@/components/link-button'
import { TemplatePreview } from '@/components/templates/template-preview'
import { ToggleButtons } from '@/components/toggle-buttons'
import { CATEGORIES, TEMPLATES } from '@/lib/templates'

const FILTERS = ['all', ...CATEGORIES] as const

export function TemplateGallery() {
  const locale = useLocale()
  const t = useTranslations('templates')
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all')
  const shows = (category: string) => filter === 'all' || filter === category
  const total = TEMPLATES.filter(({ category }) => shows(category)).length

  return (
    <div className="grid gap-8">
      <div className="grid gap-2">
        <ToggleButtons label={t('filter')} names={FILTERS} value={filter} onChange={setFilter} textOf={(name) => t(`categories.${name}`)} />
        <p className="os-muted os-text-ui" role="status">{t('count', { count: total })}</p>
      </div>
      <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
        {TEMPLATES.map(({ name, category, width, height }) => {
          const title = t(`items.${name}.title`)
          const src = `/kit/templates/${name}.html`
          const preview = locale === 'en' ? src : `/kit/preview-${locale}/${name}.html`
          return (
            // Hidden and not removed, so a page that has loaded does not load again.
            <li key={name} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-os-border" hidden={!shows(category)}>
              <TemplatePreview src={preview} title={title} width={width} height={height} />
              <div className="grid flex-1 content-between gap-4 bg-os-surface p-4">
                <div className="grid gap-1">
                  <p className="os-eyebrow">{t(`categories.${category}`)}</p>
                  <h2 className="font-sans text-(length:--os-size-body)">{title}</h2>
                  <p className="os-muted os-text-ui">{t(`items.${name}.use`)}</p>
                </div>
                <div className="os-row">
                  <FileLinkButton variant="outline" href={src} target="_blank" aria-label={t('openNamed', { title })}>{t('open')}</FileLinkButton>
                  <CopyButton src={src} label={t('copyHtml')} name={t('ofTitle', { title })} />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
