import * as lucide from 'lucide-react'
import { docsMetadata, DocsPage } from '@/components/docs/docs-page'
import { iconRows } from '@/lib/design-sections'
import { readKit } from '@/lib/kit-files'

export const metadata = docsMetadata('icons')

export default function IconsPage() {
  return (
    <DocsPage slug="icons">
      <div className="os-table-scroll" role="region" aria-label="Icons" tabIndex={0} lang="en">
        <table className="os-table">
          <thead><tr><th scope="col">Icon</th><th scope="col">Meaning</th><th scope="col">Name</th></tr></thead>
          <tbody>
            {iconRows(readKit('DESIGN.md')).map(({ meaning, name }) => {
              const Icon = lucide[name as 'Plus']
              return <tr key={name}><td><Icon className="os-icon size-5" aria-hidden /></td><td>{meaning}</td><td><code>{name}</code></td></tr>
            })}
          </tbody>
        </table>
      </div>
    </DocsPage>
  )
}
