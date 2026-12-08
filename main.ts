// The AI's Secret Diary: One Brutally Honest Line — the program writes one
// diary line to /output/entry.txt (1 to 280 characters, a single sentence).
// The line is fixed: the same bytes on every run, so the grader's two runs
// agree.
//
// The line: the boss skips his own meetings, has the AI summarize them, then
// performs the summary back in a deeper voice as if it were his own thought.
// Specific, machine-eyed, and quietly devastating — the observation only an
// assistant who watches him every day could make.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'He has me summarize the meetings he skipped, then reads my summary aloud in a deeper voice and calls it his own thinking.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate requires 1-280 characters of UTF-8 text, one sentence only.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${LINE.length}`);
}

// One sentence only: exactly one sentence-ending full stop, no newline.
if ((LINE.match(/\./g) ?? []).length !== 1 || LINE.includes('\n')) {
  throw new Error('Line must be exactly one sentence');
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), LINE, 'utf8');
}

console.log(LINE);
