// What You'd Do With Your Last $100 — make.fun entry (u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
// One file, a handful of typed literal fragments, one job: emit a single
// line saying exactly what the entrant would spend their last $100 on and why.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SPEND: string = "I'd spend $40 on groceries, $30 on a haircut,";
const KEEP: string = "and keep $30 for bus fare to the interview —";
const REASON: string = "because the last hundred isn't for daydreaming,";
const PUNCHLINE: string = "it's for landing the job.";

function renderLine(): string {
  return [SPEND, KEEP, REASON, PUNCHLINE].join(" ");
}

const line: string = renderLine();

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
