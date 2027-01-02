'use client'

import { Tabs } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { type ComponentType, type ReactNode, useState } from 'react'
import { PlaygroundControls } from '@/components/library/playground-controls'
import { StageTools, type Theme, type Width } from '@/components/library/stage-tools'
import { CodeBlock } from '@/components/code-block'
import { shared } from '@/components/shared-styles'
import { TemplateFrame } from '@/components/template-frame'
import { type Playground, playgroundCode, type Value } from '@/lib/playground-code'
import type { Frame } from '@/lib/resources'
import { usePageTheme } from '@/lib/use-theme'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  frame: { position: 'relative' },
  panel: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '6px' },
  // At 768px the stage needs the whole width, so the props are under it.
  beside: { gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 1fr) 248px' } },
  area: {
    marginInline: 'auto',
    width: '100%',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
    color: 'var(--os-text)',
  },
  live: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'center', minHeight: '320px', padding: { default: '20px', [media.tablet]: 'var(--os-space-8)' } },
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
  const firstWidth = frame?.phone ? '360' : 'full'
  const firstValues = () => Object.fromEntries(playground?.controls.map(({ name, initial }) => [name, initial]) ?? [])
  const [width, setWidth] = useState<Width>(firstWidth)
  const [values, setValues] = useState<Record<string, Value>>(firstValues)
  const [round, setRound] = useState(0)

  function reset() {
    setChosen(undefined)
    setWidth(firstWidth)
    setValues(firstValues())
    setRound(round + 1) // a new element, so that what was typed or opened in it is gone too
  }

  const preview = (
    <div {...stylex.props(styles.panel, playground && width !== '768' && styles.beside)}>
      <StageTools theme={theme} onTheme={(theme) => setChosen({ on: pageTheme, theme })} width={frame?.size ? undefined : width} onWidth={setWidth} onReset={reset} src={src} />
      {src !== undefined
        ? <div {...stylex.props(styles.area, styles.framed)}><TemplateFrame key={round} src={src} title={title} size={frame.size} theme={theme} maxWidth={width === 'full' ? undefined : Number(width)} /></div>
        : (
          // A dialog or a toast of the example opens over the page, so it has the theme of the page.
          <div role="group" aria-label={title} lang={playground && 'en'} data-theme={own} data-preview={example} data-playground={playground ? '' : undefined} {...stylex.props(styles.area, styles.live, styles[width])}>
            <div key={round} className={`preview ${stylex.props(styles.centered).className}`}><Preview {...values} /></div>
          </div>
        )}
      {playground && <PlaygroundControls controls={playground.controls} values={values} onChange={(name, value) => setValues({ ...values, [name]: value })} />}
    </div>
  )
  return (
    <div id="preview" {...stylex.props(styles.frame)}>
      <h2 {...stylex.props(shared.hidden)}>{t('preview')}</h2>
      <Tabs
        look="line"
        label={title}
        tabs={[
          { value: 'preview', label: t('preview'), content: preview },
          { value: 'code', label: t('code'), content: playground ? <CodeBlock text={playgroundCode(playground, values)} name={title} /> : code },
        ]}
      />
    </div>
  )
}
