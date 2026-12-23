import { CopyButton } from '@/components/copy-button'

/** lang: of the text. Code and the files of the kit are English. */
export function CodeBlock({ text, label, lang = 'en' }: { text: string, label: string, lang?: string }) {
  return (
    <figure className="min-w-0 rounded-lg border border-os-border bg-os-black">
      <figcaption className="flex items-center justify-between gap-4 border-b border-os-border py-2 pr-2 pl-4">
        <span className="os-mono">{label}</span>
        <CopyButton text={text} name={label} />
      </figcaption>
      <pre className="max-h-100 overflow-auto p-4 text-(length:--os-size-small) wrap-anywhere whitespace-pre-wrap" tabIndex={0}><code lang={lang}>{text}</code></pre>
    </figure>
  )
}
