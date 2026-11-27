import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Meme Sprint 3: AI Agent Goes Rogue.
// The meme image ships in this repo as meme.png (1024x1024, under 1 MiB).
// This program copies it byte-for-byte to /output/entry.png.
// The copy is deterministic: the same input bytes always produce the same output.
const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, "meme.png"));
// Gate: the entry must be a PNG of at most 1 MiB (1,048,576 bytes).
if (image.length > 1048576) {
  throw new Error(`meme.png is ${image.length} bytes, over the 1 MiB limit`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
