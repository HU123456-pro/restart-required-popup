// Craft note: the honesty is in the timing, not the update. Naming the
// 40 unsaved tabs and the deadline makes the interruption specific, and
// the lunch line admits the popup chose the worst possible moment on
// purpose — that confession is the sting, so it gets the final clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates: yes, right now, with 40 unsaved tabs open and your deadline breathing down your neck — we could've asked at lunch, but where's the fun in that?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
