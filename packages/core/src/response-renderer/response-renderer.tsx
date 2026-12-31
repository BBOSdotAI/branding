import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { ArtifactList, ArtifactRow } from '../artifact-row/artifact-row.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { CodeBox } from '../code-box.tsx'
import { noticeStyles } from '../notice-styles.ts'
import { Skeleton } from '../skeleton/skeleton.tsx'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'
import { safeHref } from './safe-href.ts'

const blink = stylex.keyframes({ '50%': { opacity: 0 } })

const styles = stylex.create({
  answer: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },
  // A block brings its own space, so that the list of finished blocks takes none while it is empty.
  block: { boxSizing: 'border-box', marginTop: { default: size['--os-space-4'], ':first-child': 0 } },
  afterFinished: { marginTop: size['--os-space-4'] },
  text: { boxSizing: 'border-box', maxWidth: '72ch', whiteSpace: 'pre-line' },
  figure: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-1'], margin: 0 },
  quote: {
    boxSizing: 'border-box',
    margin: 0,
    paddingInlineStart: size['--os-space-4'],
    borderInlineStartWidth: size['--os-stroke'],
    borderInlineStartStyle: 'solid',
    borderInlineStartColor: color['--os-border-strong'],
  },
  source: { boxSizing: 'border-box', paddingInlineStart: size['--os-space-4'], color: color['--os-muted'], fontSize: type['--os-size-ui'] },
  link: {
    color: color['--os-text'],
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  caret: {
    boxSizing: 'border-box',
    display: 'inline-block',
    width: '8px',
    height: '1em',
    marginInlineStart: size['--os-space-1'],
    backgroundColor: { default: color['--os-accent'], '@media (forced-colors: active)': 'CanvasText' },
    verticalAlign: 'text-bottom',
    animationName: { default: blink, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: motion['--os-duration-loop'],
    animationTimingFunction: 'steps(1)',
    animationIterationCount: 'infinite',
  },
})

/**
 * One part of an answer. The project turns the Markdown of the model into blocks. "text" takes elements for bold
 * text or a list: build them from the parsed Markdown, never from a string of HTML.
 */
export type ResponseBlock = { id: string } & (
  | { type: 'text'; text: ReactNode }
  | { type: 'code'; code: string; language?: string }
  | { type: 'quote'; text: string; source: string; href?: string }
  | { type: 'artifact'; name: string; author: string; version: string | number; href: string }
)

const LABELS = { code: 'Code', waiting: 'Waiting for the answer', empty: 'There is no answer', version: 'Version', open: 'Open' }

export type ResponseRendererProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The parts, in order. Each id is used once and stays the same while the block grows. */
  blocks: ResponseBlock[]
  /** The last block still grows. */
  streaming?: boolean
  /** Why the answer stopped before its end. What has arrived stays. */
  error?: string
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
}

function Block({ block, text, growing }: { block: ResponseBlock; text: typeof LABELS; growing?: boolean }) {
  const caret = growing && <span aria-hidden {...stylex.props(styles.caret)} />
  if (block.type === 'text') return <div {...stylex.props(styles.text)}>{block.text}{caret}</div>
  if (block.type === 'code') {
    return (
      <figure {...stylex.props(styles.figure)}>
        {block.language && <figcaption {...stylex.props(cardStyles.mono)}>{block.language}</figcaption>}
        <CodeBox label={[text.code, block.language].filter(Boolean).join(' ')}>{block.code}</CodeBox>
      </figure>
    )
  }
  const href = safeHref(block.href)
  if (block.type === 'artifact') {
    if (!href) return <div {...stylex.props(styles.text)}>{`${block.name} · ${block.author} · ${text.version} ${block.version}`}</div>
    return <ArtifactList><ArtifactRow name={block.name} author={block.author} version={block.version} href={href} versionLabel={text.version} openLabel={text.open} /></ArtifactList>
  }
  return (
    <figure {...stylex.props(styles.figure)}>
      <blockquote {...stylex.props(styles.quote)}>{block.text}{caret}</blockquote>
      <figcaption {...stylex.props(styles.source)}>{href ? <a href={href} rel="noreferrer" {...stylex.props(styles.link)}>{block.source}</a> : block.source}</figcaption>
    </figure>
  )
}

export function ResponseRenderer({ blocks, streaming = false, error, labels, className, ...props }: ResponseRendererProps) {
  const text = { ...LABELS, ...labels }
  const growing = streaming ? blocks.at(-1) : undefined
  const finished = growing ? blocks.slice(0, -1) : blocks
  const nothing = !blocks.length && !error
  return (
    <div {...props} className={classNames(stylex.props(styles.answer).className, className)}>
      {/* A block is announced once, when it is finished and moves in here. */}
      <div aria-live="polite">
        {finished.map((block) => <div key={block.id} {...stylex.props(styles.block)}><Block block={block} text={text} /></div>)}
      </div>
      {growing && <div {...stylex.props(finished.length > 0 && styles.afterFinished)}><Block block={growing} text={text} growing /></div>}
      {nothing && (streaming ? <Skeleton label={text.waiting} /> : <p {...stylex.props(cardStyles.muted)}>{text.empty}</p>)}
      {error && <p role="alert" {...stylex.props(noticeStyles.error, blocks.length > 0 && styles.afterFinished)}>{error}</p>}
    </div>
  )
}
