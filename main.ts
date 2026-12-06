import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one joke about an AI agent — the apology habit, the invented
// citation, and the long explanation of a job finished in seconds. Setup
// stacks three true agent behaviours; the turn lands in the last few words.
// v2: tightened — dropped "and then" and "how it" so the punchline hits sooner.
const ENTRY =
  "My AI agent apologised three times, cited a paper that doesn't exist, then spent ten minutes explaining a job it finished in four seconds.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
