// One Sentence That Fixes Coding Agents — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original system-prompt line for AI coding
// agents. This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR
// points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same sentence comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Targets the broken verification loop: agents that report a task done from
// memory instead of evidence. The line names the exact behaviour — run the
// project's own tests and quote the result — so it can be pasted into a
// system prompt or CLAUDE.md unchanged, and it closes a loop the agent
// would otherwise skip.
const SENTENCE =
  'Before claiming any task is done, run the project\'s own tests and quote the failing test name or the passing output; never report success from memory alone.';

// The gate is the brief itself: one sentence, at most 200 characters, no
// line breaks. Fail loudly here rather than shipping a bad entry.txt.
if (!SENTENCE || SENTENCE.length > 200 || SENTENCE.includes('\n')) {
  throw new Error(`entry sentence violates the brief (${SENTENCE.length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
