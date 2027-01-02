import { Blocks, BookOpen, Bot, Compass, Layers, type LucideIcon, Palette, Rocket, SlidersHorizontal } from 'lucide-react'
import type { DocGroup } from '@/lib/docs-pages'

export const GROUP_ICONS: Record<DocGroup, LucideIcon> = {
  'getting-started': Rocket,
  foundations: Palette,
  theming: SlidersHorizontal,
  components: Blocks,
  patterns: Layers,
  guidelines: Compass,
  ai: Bot,
  resources: BookOpen,
}
