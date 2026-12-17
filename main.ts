// The Pillow's Alibi — make.fun entry.
// Final: a face-down promise, signed in drool, duly honored.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defense, you whispered 'five more minutes' into me, face-down, and I honor every contract signed in drool.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
