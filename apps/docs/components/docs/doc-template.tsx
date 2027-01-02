import { Breadcrumb } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { PageContents } from '@/components/docs/page-contents'
import { PageSteps, type Step } from '@/components/docs/page-steps'
import { PageHeader } from '@/components/page-header'
import { Link } from '@/i18n/navigation'
import type { Heading } from '@/lib/docs-text'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  page: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)' },
  // The contents come first in the page, and stand on the right when there is room.
  split: { gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.wide]: 'minmax(0, 1fr) 176px' }, gridTemplateRows: { default: null, [media.wide]: 'auto 1fr' }, columnGap: 'var(--os-space-12)' },
  head: { gridColumn: { default: null, [media.wide]: '1' }, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  aside: { display: 'grid', gridColumn: { default: null, [media.wide]: '2' }, gridRow: { default: null, [media.wide]: '1 / span 2' } },
  facts: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--os-space-2) var(--os-space-6)', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)' },
})

type Props = {
  /** The pages above this one. Without href it is only a name. */
  crumbs: { label: string, href?: string }[]
  title: string
  description: string
  lang?: 'en'
  /** The line under the description: status, package, actions. */
  facts?: ReactNode
  headings: Heading[]
  steps: { previous?: Step, next?: Step }
  children: ReactNode
}

/** Every page of the docs, and of one item of the library. */
export function DocTemplate({ crumbs, title, description, lang, facts, headings, steps, children }: Props) {
  const t = useTranslations('docs')
  const split = headings.length > 1
  return (
    <div {...stylex.props(styles.page, split && styles.split)}>
      <div {...stylex.props(styles.head)}>
        <PageHeader
          above={<Breadcrumb label={t('pathLabel')} items={[...crumbs.map(({ label, href }) => ({ label, ...(href && { render: <Link href={href} /> }) })), { label: title }]} />}
          title={title}
          description={description}
          lang={lang}
        />
        {facts && <div {...stylex.props(styles.facts)}>{facts}</div>}
      </div>
      {split && <div {...stylex.props(styles.aside)}><PageContents headings={headings} /></div>}
      <div {...stylex.props(styles.page)}>
        {children}
        <PageSteps {...steps} />
      </div>
    </div>
  )
}
