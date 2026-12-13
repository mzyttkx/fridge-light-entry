// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry.
// One line, 160 characters or fewer, spoken by the fridge light:
// the leftover named concretely, the mumbled excuse, who gets
// blamed at breakfast, and a turn in the last clause.
// Node 22, standard library only. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Cold lasagna straight from the dish is the concrete leftover;
// "just checking it's still good" is the excuse mumbled mid-bite;
// the cat takes the blame at breakfast — and the last clause
// turns it: the cat has been dead since June, so the alibi was
// never going to survive the morning.
const line =
  "3 a.m., cold lasagna straight from the dish: 'just checking it's still good,' he mumbled — blame the cat at breakfast, though the cat's been dead since June.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
// Count code points rather than UTF-16 units.
const charCount = [...line].length;
if (charCount < 1 || charCount > 160 || line.trim() === '') {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// Brief guard: the leftover, the excuse, the breakfast blame and
// the turn must all survive any future edit, on one trimmed line.
for (const part of ['cold lasagna', "just checking it's still good", 'blame the cat at breakfast', 'dead since June']) {
  if (!line.includes(part)) {
    console.error(`line lost a brief element: ${part}`);
    process.exit(1);
  }
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);
