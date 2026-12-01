import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the phone had another hour in it — then the camera opened
// to photograph lunch again, and it chose peace. Spite, not begging.
const ENTRY =
  "Final words: I had another hour in me. Then you opened the camera to photograph your lunch again, and I chose peace.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry length ${chars} outside gate 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

function writeEntry(): void {
  checkGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

writeEntry();
