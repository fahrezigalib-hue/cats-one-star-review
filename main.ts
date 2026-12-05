// One-Star Review, Written by the Cat — entry for make.fun
// Writes the cat's one-star review of the owner's work-from-home setup
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. He stole my chair, types on my warm laptop all day, then calls my keyboard naps 'a security incident.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 130) {
  throw new Error(`review out of bounds: ${LINE.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
