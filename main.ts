import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs - CSV dedupe: one read, one pass, one write.
// Whole-line compare: quotes/commas pass through, no CSV parser.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const input = process.argv[2] ??
  '/input/' + readdirSync('/input').find((f) => f.endsWith('.in'));
const output = process.argv[3] ??
  input.replace(/^\\/input\\//, '/output/').replace(/\\.in$/, '.out');
const text = readFileSync(input, 'utf8');
if (text === '') {
  writeFileSync(output, '');
} else {
  const lines = text.split('\\n');
  if (lines.at(-1) === '') lines.pop(); // one trailing empty line ignored
  const seen = new Set(); // O(1) lookup per row
  const kept = [lines[0]]; // header once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], size = seen.size;
    seen.add(row); // size grows only on first occurrence
    if (seen.size > size) kept.push(row); // first wins, original order
  }
  writeFileSync(output, kept.join('\\n') + '\\n');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
