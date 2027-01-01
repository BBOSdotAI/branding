'use client'

import { ButtonLink, Tabs } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { type ComponentType, type ReactNode, useState } from 'react'
import { ChoiceButtons } from '@/components/library/choice-buttons'
import { PlaygroundControls } from '@/components/library/playground-controls'
import { CodeBlock } from '@/components/code-block'
import { TemplateFrame } from '@/components/template-frame'
import { type Playground, playgroundCode, type Value } from '@/lib/playground-code'
import type { Frame } from '@/lib/resources'
import { usePageTheme } from '@/lib/use-theme'
import { media } from '../../lib/breakpoints.stylex.ts'

type Theme = 'dark' | 'light'
type Width = '360' | '768' | 'full'

const ROOMY = '@media (min-width: 1024px) and (pointer: fine)'

const styles = stylex.create({
  panel: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  toolbar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 'var(--os-space-2)',
    // Up, onto the line of the tabs.
    marginTop: { default: null, [ROOMY]: 'calc(-1 * (var(--os-control) + var(--os-space-4)))' },
    marginInlineStart: { default: null, [ROOMY]: 'auto' },
    alignSelf: 'start',
  },
  area: {
    marginInline: 'auto',
    width: '100%',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
    color: 'var(--os-text)',
  },
  live: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'center', minHeight: '360px', padding: { default: '20px', [media.tablet]: 'var(--os-space-12)' } },
  framed: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'center', padding: { default: 0, [media.tablet]: '20px' } },
  centered: { justifyContent: 'center' },
  360: { maxWidth: '360px', padding: '20px' },
  768: { maxWidth: '768px' },
  full: { maxWidth: null },
})

type PreviewStageProps = {
  title: string
  /** The written code, or nothing with a playground: it writes its own. */
  code?: ReactNode
  /** The key of the example that is shown. Its words are in the language of the page. */
  example?: string
  playground?: Playground
} & ({ Preview: ComponentType<Record<string, Value>>, src?: undefined, frame?: undefined } | { Preview?: undefined, src: string, frame: Frame })

/** The item live, in either theme and at a chosen width, with its code behind the second tab. */
export function PreviewStage({ title, code, example, playground, Preview, src, frame }: PreviewStageProps) {
  const t = useTranslations('library.page')
  const pageTheme = usePageTheme()
  // A choice lasts until the page changes its own theme.
  const [chosen, setChosen] = useState<{ on: Theme, theme: Theme }>()
  const own = chosen?.on === pageTheme ? chosen.theme : undefined
  const theme = own ?? pageTheme
  const [width, setWidth] = useState<Width>(frame?.phone ? '360' : 'full')
  const [values, setValues] = useState<Record<string, Value>>(() => Object.fromEntries(playground?.controls.map(({ name, initial }) => [name, initial]) ?? []))

  const preview = (
    <div {...stylex.props(styles.panel)}>
      <div {...stylex.props(styles.toolbar)}>
        <ChoiceButtons label={t('theme')} value={theme} onChange={(theme) => setChosen({ on: pageTheme, theme })} options={[{ value: 'dark', label: t('dark') }, { value: 'light', label: t('light') }]} />
        {!frame?.size && <ChoiceButtons label={t('width')} value={width} onChange={setWidth} options={[{ value: '360', label: '360' }, { value: '768', label: '768' }, { value: 'full', label: t('full') }]} />}
        {src && <ButtonLink href={src} target="_blank">{t('open')}</ButtonLink>}
      </div>
      {src !== undefined
        ? <div {...stylex.props(styles.area, styles.framed)}><TemplateFrame src={src} title={title} size={frame.size} theme={theme} maxWidth={width === 'full' ? undefined : Number(width)} /></div>
        : (
          // A dialog or a toast of the example opens over the page, so it has the theme of the page.
          <div role="group" aria-label={title} lang={playground && 'en'} data-theme={own} data-preview={example} data-playground={playground ? '' : undefined} {...stylex.props(styles.area, styles.live, styles[width])}>
            <div className={`preview ${stylex.props(styles.centered).className}`}><Preview {...values} /></div>
          </div>
        )}
      {playground && <PlaygroundControls controls={playground.controls} values={values} onChange={(name, value) => setValues({ ...values, [name]: value })} />}
    </div>
  )
  return (
    <Tabs
      label={title}
      tabs={[
        { value: 'preview', label: t('preview'), content: preview },
        { value: 'code', label: t('code'), content: playground ? <CodeBlock text={playgroundCode(playground, values)} label={t('code')} name={title} /> : code },
      ]}
    />
  )
}
