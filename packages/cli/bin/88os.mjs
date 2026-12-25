#!/usr/bin/env node
import { run } from '../src/commands.mjs'

process.exitCode = run(process.argv.slice(2), process.cwd(), console.log)
