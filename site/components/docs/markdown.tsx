import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CodeBlock } from '@/components/code-block'
import { EnglishNote } from '@/components/docs/english-note'

type HastNode = { value?: string, tagName?: string, children?: HastNode[] }

const textOf = ({ value = '', children = [] }: HastNode): string => value + children.map(textOf).join('')

const cellsOf = (node: HastNode): HastNode[] => (node.tagName === 'th' ? [node] : (node.children ?? []).flatMap(cellsOf))

/** Styles sit on the elements, so nothing here reaches a preview of the kit. */
const COMPONENTS: Components = {
  p: ({ children }) => <p className="max-w-prose">{children}</p>,
  ul: ({ children }) => <ul className="grid max-w-prose grid-cols-1 list-disc gap-2 pl-6 marker:text-os-muted">{children}</ul>,
  ol: ({ children }) => <ol className="grid max-w-prose grid-cols-1 list-decimal gap-2 pl-6 marker:text-os-muted">{children}</ol>,
  code: ({ children }) => <code className="rounded-sm bg-os-surface-raised px-1 box-decoration-clone py-0.5 text-[0.875em] wrap-break-word">{children}</code>,
  pre: ({ node }) => {
    const code = node?.children[0]
    if (code?.type !== 'element' || code.children[0]?.type !== 'text') return null
    const [language] = [code.properties.className].flat()
    return <CodeBlock text={code.children[0].value.trimEnd()} label={language ? String(language).replace('language-', '') : 'Text'} />
  },
  table: ({ node, children }) => (
    <div className="os-table-scroll" role="region" aria-label={cellsOf(node as HastNode).map(textOf).join(', ')} tabIndex={0}>
      <table className="os-table whitespace-normal [&_td]:min-w-32 [&_td]:py-2">{children}</table>
    </div>
  ),
}

/** Text of DESIGN.md, which is English. */
export function Markdown({ children }: { children: string }) {
  return (
    <>
      <EnglishNote />
      <div className="grid grid-cols-1 gap-6" lang="en">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>{children}</ReactMarkdown>
      </div>
    </>
  )
}
