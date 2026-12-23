import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadGroups } from './kit-examples.ts'

/** Reads a file of the kit copy. Every page is static, so this runs during the build and never for a request. */
export const readKit = (path: string) => readFileSync(join(process.cwd(), '88os', path), 'utf8').replaceAll('\r\n', '\n')

export const kitGroups = () => loadGroups(readKit)
