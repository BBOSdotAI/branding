import * as stylex from '@stylexjs/stylex'
import { useLocale, useTranslations } from 'next-intl'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CodeBlock } from '@/components/code-block'
import { PackageInstall } from '@/components/docs/package-install'
import { Link } from '@/i18n/navigation'
import type { Heading } from '@/lib/docs-text'

type HastNode = { value?: string, tagName?: string, children?: HastNode[] }

const textOf = ({ value = '', children = [] }: HastNode): string => value + children.map(textOf).join('')
const cellsOf = (node: HastNode): HastNode[] => (node.tagName === 'th' ? [node] : (node.children ?? []).flatMap(cellsOf))

const styles = stylex.create({
  text: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-6)', overflowWrap: 'break-word' },
  heading: { marginTop: { default: 'var(--os-space-4)', ':first-child': 0 } },
  paragraph: { maxWidth: '65ch' },
  list: { display: 'grid', gap: 'var(--os-space-2)', maxWidth: '65ch', margin: 0, paddingInlineStart: 'var(--os-space-6)' },
  code: {
    paddingInline: 'var(--os-space-1)',
    borderRadius: 'var(--os-radius-sm)',
    backgroundColor: 'var(--os-surface-raised)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: '0.875em',
  },
  frame: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 'var(--os-size-ui)', textAlign: 'start' },
  cell: {
    minWidth: '128px',
    padding: 'var(--os-space-2)',
    paddingInlineEnd: 'var(--os-space-4)',
    paddingInlineStart: { default: 'var(--os-space-4)', ':first-child': 0 },
    borderBottomWidth: 'var(--os-stroke)',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--os-border)',
    textAlign: 'start',
    verticalAlign: 'top',
  },
  head: { color: 'var(--os-muted)', fontWeight: 500 },
})

/** name: what follows the language after the ```. A block of the language "text" is for people, so it is translated. */
function Block({ text, language, name }: { text: string, language?: string, name?: string | null }) {
  const t = useTranslations('docs')
  const locale = useLocale()
  const install = language === 'sh' && !name && text.match(/^npm install ((?!.*-g\b).+)$/)
  if (install) return <PackageInstall what={install[1]} />
  const label = name ?? language ?? t('plainText')
  return <CodeBlock text={text} label={label} name={label} lang={language === 'text' ? locale : 'en'} />
}

const COMPONENTS: Components = {
  // A page of the site gets the language in front, a file such as /DESIGN.md does not.
  a: ({ href = '', children }) => (/^\/[^.]*$/.test(href) ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>),
  p: ({ children }) => <p {...stylex.props(styles.paragraph)}>{children}</p>,
  ul: ({ children }) => <ul {...stylex.props(styles.list)}>{children}</ul>,
  ol: ({ children }) => <ol {...stylex.props(styles.list)}>{children}</ol>,
  code: ({ children }) => <code lang="en" {...stylex.props(styles.code)}>{children}</code>,
  pre: ({ node }) => {
    const code = node?.children[0]
    if (code?.type !== 'element' || code.children[0]?.type !== 'text') return null
    const [language] = [code.properties.className].flat()
    return <Block text={code.children[0].value.trimEnd()} language={language ? String(language).replace('language-', '') : undefined} name={code.data?.meta} />
  },
  table: ({ node, children }) => (
    <div role="region" aria-label={cellsOf(node as HastNode).map(textOf).join(', ')} tabIndex={0} {...stylex.props(styles.frame)}>
      <table {...stylex.props(styles.table)}>{children}</table>
    </div>
  ),
  th: ({ children }) => <th scope="col" {...stylex.props(styles.cell, styles.head)}>{children}</th>,
  td: ({ children }) => <td {...stylex.props(styles.cell)}>{children}</td>,
}

/** Text of content/, in the language of the page. headings: the ids of the "##" headings, for the links to them. */
export function Markdown({ children, headings = [] }: { children: string, headings?: Heading[] }) {
  const components: Components = {
    ...COMPONENTS,
    h2: ({ node, children }) => <h2 id={headings.find(({ title }) => title === textOf(node as HastNode))?.id} {...stylex.props(styles.heading)}>{children}</h2>,
  }
  return (
    <div {...stylex.props(styles.text)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
    </div>
  )
}
