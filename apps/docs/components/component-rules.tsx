import { Table } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { shared } from '@/components/shared-styles'
import type { ComponentEntry } from '@/lib/component-entry'

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  title: { margin: 0, fontSize: 'var(--os-size-body)', fontWeight: 600 },
  list: { display: 'grid', gap: 'var(--os-space-2)', margin: 0, paddingInlineStart: 'var(--os-space-6)', overflowWrap: 'anywhere' },
})

function List({ items }: { items: Record<string, string> }) {
  return (
    <ul {...stylex.props(styles.list)}>
      {Object.entries(items).map(([key, text]) => <li key={key}>{text}</li>)}
    </ul>
  )
}

/** The props, what to do and not to do, and accessibility. */
export async function ComponentRules({ entry, locale }: { entry: ComponentEntry, locale: Locale }) {
  const t = await getTranslations('components.page')
  const translated = locale === 'en' ? undefined : entry[locale]
  const { guidelines, a11y } = translated ?? entry.en
  const props = Object.entries(entry.en.props)
  return (
    <>
      <section {...stylex.props(styles.section)}>
        <h2>{t('props')}</h2>
        {!props.length && <p {...stylex.props(shared.muted)}>{t('noProps')}</p>}
        {props.length > 0 && (
          <Table
            label={t('props')}
            columns={[
              { key: 'name', header: t('name'), mono: true },
              { key: 'type', header: t('type'), mono: true, wrap: true },
              { key: 'default', header: t('default'), mono: true },
              { key: 'description', header: t('description'), wrap: true },
            ]}
            rows={props.map(([name, { type, default: value, description }]) => ({
              id: name,
              cells: { name, type, default: value ?? '—', description: translated?.props[name] ?? description },
            }))}
          />
        )}
      </section>
      <section {...stylex.props(styles.section)}>
        <h2>{t('do')}</h2>
        <List items={guidelines.do} />
        <h2>{t('dont')}</h2>
        <List items={guidelines.dont} />
      </section>
      <section {...stylex.props(styles.section)}>
        <h2>{t('a11y')}</h2>
        <List items={a11y} />
      </section>
    </>
  )
}
