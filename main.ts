import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

// Revised draft: tightened client pitch-deck frame shift with crisp beat & zero filler
const EXCUSE =
  "I wasn't asleep—I was testing the pitch deck as a client. Bad news: we lose them on slide 6.";

export function buildExcuse(): string {
  return EXCUSE;
}

export function writeEntry(outputPath: string = DEFAULT_OUTPUT_PATH): string {
  const line = buildExcuse().trim();
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(`Invalid entry length: ${charCount}`);
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
  return line;
}

writeEntry(process.argv[2] ?? DEFAULT_OUTPUT_PATH);
