import * as stylex from '@stylexjs/stylex'
import { type ComponentType, useEffect, useState } from 'react'
import { quickStyles as styles } from '@/components/library/browse/quick-styles'
import { TemplateFrame } from '@/components/template-frame'
import { PREVIEWS } from '@/generated/previews'
import type { CardItem } from '@/lib/library-cards'
import type { Value } from '@/lib/playground-code'
import { usePageTheme } from '@/lib/use-theme'

type QuickStageProps = {
  item: CardItem
  /** The export that is shown. Nothing until it is known which one. */
  example?: string
  values: Record<string, Value>
  /** False while the quick look opens: a whole page would hold up its motion. */
  arrived: boolean
  /** 1 or -1: where the item came from. 0: it was opened. */
  way: number
  label: string
}

/** The item itself, to use and not only to look at. */
export function QuickStage({ item, example, values, arrived, way, label }: QuickStageProps) {
  const theme = usePageTheme()
  if ('src' in item.preview) {
    const { src, size } = item.preview
    const picture = item.kind === 'illustration'
    return (
      <div {...stylex.props(styles.stage, styles.framed, picture && styles.picture)}>
        {arrived && (
          <div {...stylex.props(picture ? styles.whole(size.width / size.height) : styles.page)}>
            <TemplateFrame fill src={src} title={label} size={picture ? size : undefined} theme={theme} maxWidth={size.width < 480 ? size.width : undefined} />
          </div>
        )}
      </div>
    )
  }
  return (
    <div role="group" aria-label={label} tabIndex={0} lang={example === 'playground' || item.lang ? 'en' : undefined} data-quick-stage {...stylex.props(styles.stage)}>
      {example && <Live slug={item.slug} example={example} values={values} way={way} wide={item.preview.fit === 'bleed'} />}
    </div>
  )
}

function Live({ slug, example, values, way, wide }: { slug: string, example: string, values: Record<string, Value>, way: number, wide: boolean }) {
  const [Shown, setShown] = useState<ComponentType<Record<string, Value>>>()

  useEffect(() => {
    let current = true
    // An example that does not load leaves the stage empty. The full page has it too.
    PREVIEWS[slug]().then((module) => { if (current) setShown(() => (module as Record<string, ComponentType>)[example]) }, () => {})
    return () => { current = false }
  }, [slug, example])

  return <div className={`preview ${stylex.props(styles.live, wide && styles.wide, way !== 0 && styles.come, styles.from(way)).className}`}>{Shown && <Shown {...values} />}</div>
}
