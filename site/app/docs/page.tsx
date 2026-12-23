import Link from 'next/link'
import { CodeBlock } from '@/components/code-block'
import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { installCommands } from '@/lib/design-sections'
import { readKit } from '@/lib/kit-files'
import { PROMPTS } from '@/lib/prompts'

export const metadata = docsMetadata('')

const TOC = [{ id: 'add-the-kit', title: '1. Add the kit' }, { id: 'tell-the-agent', title: '2. Tell the agent' }, { id: 'ask-for-work', title: '3. Ask for work' }]
const COMMAND_LABELS = ['shadcn/ui, CSS in app/ or src/', 'shadcn/ui, CSS in src/app/']

export default function GettingStartedPage() {
  return (
    <DocsPage slug="" toc={TOC}>
      <DocsSection {...TOC[0]} text="HTML thường: chép cả thư mục kit vào gốc project và đặt tên là 88os. Project có shadcn/ui: chạy một trong hai lệnh add trong project đó.">
        <CodeBlock text="cp -r path/to/branding/kit ./88os" label="Plain HTML" />
        {installCommands(readKit('DESIGN.md')).map((command, index) => <CodeBlock key={command} text={command} label={COMMAND_LABELS[index]} />)}
        <p className="os-muted">Cách nạp font và CSS nằm ở trang <Link className="text-os-text underline underline-offset-4" href="/docs/overview">Overview</Link>.</p>
      </DocsSection>
      <DocsSection {...TOC[1]} text="Dán đoạn này vào AGENTS.md hoặc CLAUDE.md. AI không tự tìm đọc DESIGN.md nếu không được nhắc.">
        <CodeBlock text={readKit('agents-snippet.md')} label="AGENTS.md" />
      </DocsSection>
      <DocsSection {...TOC[2]} text="Prompt mẫu. Đổi phần nội dung cho hợp project.">
        {PROMPTS.map(([label, prompt]) => <CodeBlock key={label} text={prompt} label={label} />)}
      </DocsSection>
    </DocsPage>
  )
}
