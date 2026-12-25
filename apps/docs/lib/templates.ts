import { TEMPLATES } from '../../../packages/cli/src/template-list.mjs'

export type TemplateName = keyof typeof TEMPLATES

export const TEMPLATE_NAMES = Object.keys(TEMPLATES) as TemplateName[]

export const templatePath = (name: string) => `/templates/${name}`

/** The templates that are a picture of one size: the site scales them down to fit. */
export const FIXED_SIZES: Partial<Record<TemplateName, { width: number, height: number }>> = {
  'social-cover': { width: 1080, height: 1350 },
  'pitch-slide': { width: 1920, height: 1080 },
}
