#!/usr/bin/env node
import { run } from '../src/commands.mjs'

const args = process.argv.slice(2)
// The MCP SDK is loaded for this command only.
if (args[0] === 'mcp' && !args.includes('--help')) (await import('../src/mcp.mjs')).serve()
else process.exitCode = run(args, process.cwd(), console.log)
