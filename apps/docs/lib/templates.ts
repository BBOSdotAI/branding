import { RESOURCES } from '../../../packages/cli/resources/index.ts'

export type TemplateName = keyof typeof RESOURCES

export const TEMPLATE_NAMES = Object.keys(RESOURCES) as TemplateName[]

export const templatePath = (name: string) => `/templates/${name}`

/** The templates that are a picture of one size: the site scales them down to fit. */
export const FIXED_SIZES: Partial<Record<TemplateName, { width: number, height: number }>> = {
  'social-cover': { width: 1080, height: 1350 },
  'pitch-slide': { width: 1920, height: 1080 },
}
