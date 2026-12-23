'use client'

import { useTranslations } from 'next-intl'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Link } from '@/i18n/navigation'
import { matchesSearch } from '@/lib/search'

type BrowserGroup = { title: string, description: string, items: { slug: string, name: string, title: string, use: string, preview: ReactNode }[] }

export function ComponentBrowser({ groups }: { groups: BrowserGroup[] }) {
  const t = useTranslations('components')
  const [query, setQuery] = useState('')
  const search = useRef<HTMLInputElement>(null)
  const found = groups
    .map((group) => ({ ...group, items: group.items.filter(({ name, title, use }) => matchesSearch(query, `${title} ${name} ${use}`)) }))
    .filter(({ items }) => items.length)
  const total = found.reduce((sum, { items }) => sum + items.length, 0)

  function clear() {
    setQuery('')
    search.current?.focus() // the button is about to go away
  }

  return (
    <div className="grid gap-12">
      <div className="os-field max-w-md">
        <label className="os-label" htmlFor="component-search">{t('search')}</label>
        <Input ref={search} className="h-(--os-control)" id="component-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" spellCheck={false} />
        <p className="os-hint" role="status">{t('count', { count: total })}</p>
      </div>
      {found.map(({ title, description, items }) => (
        <section key={title} className="grid gap-6">
          <div className="grid gap-2">
            <h2>{title}</h2>
            <p className="os-muted">{description}</p>
          </div>
          <ul className="grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
            {items.map(({ slug, title, use, preview }) => (
              <li key={slug} className="relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-os-border transition-[border-color] duration-(--os-duration-fast) ease-(--os-ease) focus-within:border-os-border-strong hover:border-os-border-strong">
                <div className="grid h-48 content-[safe_center] overflow-hidden p-4 [&_.os-pattern]:w-40!" inert>{preview}</div>
                <div className="grid flex-1 content-start gap-1 border-t border-os-border bg-os-surface p-4">
                  <h3><Link className="no-underline after:absolute after:inset-0" href={`/components/${slug}`}>{title}</Link></h3>
                  <p className="os-muted os-text-ui line-clamp-2">{use}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {total === 0 && (
        <div className="os-empty">
          <h2 className="font-sans text-(length:--os-size-body)">{t('none')}</h2>
          <p>{t('noneText', { query })}</p>
          <Button className="px-4" variant="outline" size="lg" onClick={clear}>{t('clear')}</Button>
        </div>
      )}
    </div>
  )
}
