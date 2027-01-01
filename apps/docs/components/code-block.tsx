import * as stylex from '@stylexjs/stylex'
import { CopyButton } from '@/components/copy-button'

const styles = stylex.create({
  figure: {
    minWidth: 0,
    width: '100%',
    margin: 0,
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-tile)',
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
  // The browser gives <code> a font of its own.
  text: { fontFamily: 'inherit', fontSize: 'inherit' },
})

/** lang: of the text. Code is English on every page. */
export function CodeBlock({ text, label, name, lang = 'en' }: { text: string, label: string, name: string, lang?: string }) {
  return (
    <figure {...stylex.props(styles.figure)}>
      <figcaption {...stylex.props(styles.caption)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <CopyButton text={text} name={name} />
      </figcaption>
      <pre tabIndex={0} {...stylex.props(styles.code)}><code lang={lang} {...stylex.props(styles.text)}>{text}</code></pre>
    </figure>
  )
}
