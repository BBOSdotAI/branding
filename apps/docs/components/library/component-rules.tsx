import { Table } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { shared } from '@/components/shared-styles'
import { Advice, type Texts } from '@/components/library/item-advice'
import { Section } from '@/components/stack'
import type { ComponentEntry } from '@/lib/component-entry'

const styles = stylex.create({
  list: { display: 'grid', gap: 'var(--os-space-2)', margin: 0, paddingInlineStart: 'var(--os-space-6)', overflowWrap: 'anywhere' },
})

export function List({ items, lang }: { items: Texts, lang?: 'en' }) {
  return (
    <ul lang={lang} {...stylex.props(styles.list)}>
      {Object.entries(items).map(([key, text]) => <li key={key}>{text}</li>)}
    </ul>
  )
}

/** The ids and titles of its parts, for the contents of the page. */
export const RULES = [['props', 'props'], ['usage', 'usage'], ['accessibility', 'a11y']] as const

/** The props, what to do and not to do, and accessibility. */
export async function ComponentRules({ entry, locale }: { entry: ComponentEntry, locale: Locale }) {
  const t = await getTranslations('library.page')
  const translated = locale === 'en' ? undefined : entry[locale]
  const lang = locale === 'en' || translated ? undefined : 'en'
  const { guidelines, a11y } = translated ?? entry.en
  const props = Object.entries(entry.en.props)
  return (
    <>
      <Section id="props" title={t('props')}>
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
              cells: { name, type, default: value ?? '—', description: <span lang={lang}>{translated?.props[name] ?? description}</span> },
            }))}
          />
        )}
      </Section>
      <Section id="usage" title={t('usage')}>
        <Advice yes={{ title: t('do'), texts: guidelines.do }} no={{ title: t('dont'), texts: guidelines.dont }} lang={lang} />
      </Section>
      <Section id="accessibility" title={t('a11y')}>
        <List items={a11y} lang={lang} />
      </Section>
    </>
  )
}
