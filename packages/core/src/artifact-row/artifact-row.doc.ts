import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ArtifactRow',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'A file an agent made: name, author and version. The whole row is one link. Put rows in an ArtifactList.',
  keywords: 'file, attachment, document',
  whenToUse: ['For the files a run leaves behind, each opening on its own page.'],
  whenNotToUse: ['For links that are not files: use a DenseList.', 'For the versions of one document: use a ReviewTrail.'],
  related: ['component/approval-card', 'screen/ai-chat', 'component/response-renderer', 'component/review-trail'],
  props: {
    name: { type: 'string', description: 'The file.' },
    author: { type: 'string', description: 'The agent or person who made this version.' },
    version: { type: 'string | number', description: 'Which version of the file.' },
    href: { type: 'string', description: 'Where the file opens.' },
    render: { type: 'ReactElement', description: 'The link of a router, such as <Link href="/artifacts/9" />. It gets the look and the content.' },
    icon: { type: 'ReactNode', description: 'An svg with its own size, at the start of the row.' },
    versionLabel: { type: 'string', default: "'Version'", description: 'Your own word for version.' },
    openLabel: { type: 'string', default: "'Open'", description: 'Your own word at the end of the row.' },
  },
  guidelines: {
    do: { list: 'Put the rows in an ArtifactList.' },
    dont: { actions: 'Do not put a button in a row: the row is one link.' },
  },
  a11y: {
    link: 'The row is read as one link with the file, the author and the version. It is at least --os-touch (44px) high.',
  },
  examples: {
    list: { title: 'Files', code: '<ArtifactList><ArtifactRow name="Market Intelligence.pdf" author="Research Agent" version="1.2" href="#a1" /><ArtifactRow name="Posts for week 52.docx" author="Content Agent" version={3} href="#a2" /></ArtifactList>' },
  },
} satisfies ComponentDoc
