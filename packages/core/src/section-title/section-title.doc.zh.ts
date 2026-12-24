import type { Translation } from '../doc-types.ts'
import type { doc as english } from './section-title.doc.ts'

export const doc = {
  description: '作为幻灯片或文章某一部分的开头：小标签、标题，旁边配图案。',
  props: {
    title: '标题。',
    eyebrow: '位于标题上方，例如部分编号。',
    pattern: '放在文字旁边的图案。不填则只有文字。',
    titleAs: '标题级别，同时决定字号。',
  },
  guidelines: {
    do: { level: '遵循页面上标题级别的顺序。' },
    dont: { many: '一屏只给一个章节标题配图案，而不是每个都配。' },
  },
  a11y: {
    heading: '标题是真正的 heading；屏幕阅读器跳过图案。',
    narrow: '在狭窄处图案移到文字下方，不会遮挡内容。',
  },
  examples: {
    part: '幻灯片的一个部分',
  },
  previews: {
    part: '<SectionTitle eyebrow="第 2 部分" title="一个 Agent 指挥整个团队" pattern="orbital" />',
  },
} satisfies Translation<typeof english>
