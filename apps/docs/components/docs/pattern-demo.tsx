import { readFile } from 'node:fs/promises'
import { Tabs } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { getLocale, getTranslations } from 'next-intl/server'
import type { ComponentType } from 'react'
import { CodeBlock } from '@/components/code-block'
import { ApprovalDemo } from '@/components/docs/demos/agent-approval'
import { ListStatesDemo } from '@/components/docs/demos/empty-loading-and-error'
import { FormDemo } from '@/components/docs/demos/forms'
import { TableDemo } from '@/components/docs/demos/lists-and-tables'
import type { DocPath } from '@/lib/docs-pages'
import { media } from '../../lib/breakpoints.stylex.ts'

/** patterns/<name> has its example in demos/<name>.tsx. */
const DEMOS: Partial<Record<DocPath, ComponentType>> = {
  'patterns/forms': FormDemo,
  'patterns/agent-approval': ApprovalDemo,
  'patterns/empty-loading-and-error': ListStatesDemo,
  'patterns/lists-and-tables': TableDemo,
}

const styles = stylex.create({
  // The colour of the page: the pinned column of a table has it too.
  stage: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    justifyItems: 'center',
    padding: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-8)' },
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius-lg)',
    fontSize: 'var(--os-size-ui)',
  },
})

/** The example of a pattern, live, above the text about it. The code is the file that runs. */
export async function PatternDemo({ path }: { path: DocPath }) {
  const Demo = DEMOS[path]
  if (!Demo) return null
  const [t, title, code] = await Promise.all([
    getTranslations('library.page'),
    getTranslations('docs.pages').then((page) => page(`${path}.title`)),
    readFile(`components/docs/demos/${path.split('/')[1]}.tsx`, 'utf8'),
  ])
  const label = `${t('preview')}: ${title}`
  return (
    <Tabs
      label={label}
      look="line"
      tabs={[
        { value: 'preview', label: t('preview'), content: <div role="group" aria-label={label} lang={(await getLocale()) === 'en' ? undefined : 'en'} {...stylex.props(styles.stage)}><Demo /></div> },
        { value: 'code', label: t('code'), content: <CodeBlock text={code.replaceAll('\r\n', '\n').trimEnd()} label={`${path.split('/')[1]}.tsx`} name={title} /> },
      ]}
    />
  )
}
