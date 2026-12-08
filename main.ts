import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Packet, One Genius Upgrade — entry writer.
// The entry is a single fixed sentence, so every run produces
// byte-identical output: no timestamps, no randomness, no input.
const ENTRY =
  "Toast the dry noodle block in sesame oil until its edges crackle golden, then simmer it in the packet broth with black vinegar, so each chewy strand turns nutty, smoky and bright.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires 1-180 characters of non-blank UTF-8 text; fail loudly
// rather than writing an entry the scorer would score zero.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-180 characters, got ${ENTRY.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
