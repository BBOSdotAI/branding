import * as stylex from '@stylexjs/stylex'
import { CopyButton } from '@/components/copy-button'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  figure: {
    minWidth: 0,
    width: '100%',
    margin: 0,
  },
  caption: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 'var(--os-space-4)',
    paddingBlock: 'var(--os-space-1)',
    paddingInlineStart: 'var(--os-space-4)',
    paddingInlineEnd: 'var(--os-space-1)',
  },
  label: { color: 'var(--os-muted)', fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-small)' },
  // One or two lines with nothing to say about them: only the button, in the corner.
  bare: { position: 'relative' },
  corner: { position: 'absolute', top: 'var(--os-space-2)', insetInlineEnd: 'var(--os-space-2)' },
  code: {
    maxHeight: '400px',
    margin: 0,
    overflow: 'auto',
    padding: 'var(--os-space-4)',
    paddingTop: 'var(--os-space-1)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
    outlineOffset: { default: null, ':focus-visible': '-2px' },
  },
  bareCode: { paddingTop: 'var(--os-space-4)', paddingInlineEnd: '56px' },
  // The browser gives <code> a font of its own.
  text: { fontFamily: 'inherit', fontSize: 'inherit' },
})

/** Without a label there is no line above the code. lang: of the text. Code is English on every page. */
export function CodeBlock({ text, label, name, lang = 'en' }: { text: string, label?: string, name: string, lang?: string }) {
  return (
    <figure aria-label={label ? undefined : name} {...stylex.props(shared.tile, styles.figure, !label && styles.bare)}>
      {label && (
        <figcaption {...stylex.props(styles.caption)}>
          <span {...stylex.props(styles.label)}>{label}</span>
          <CopyButton text={text} name={name} look="icon" />
        </figcaption>
      )}
      <pre tabIndex={0} {...stylex.props(styles.code, !label && styles.bareCode)}><code lang={lang} {...stylex.props(styles.text)}>{text}</code></pre>
      {!label && <div {...stylex.props(styles.corner)}><CopyButton text={text} name={name} look="icon" /></div>}
    </figure>
  )
}
