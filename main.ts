import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE = "I warmed the production cache before deploy; it is now serving the outage at peak efficiency.";

function validate(line: string): void {
  if (line.trim().length === 0 || line.length > 180 || /[\r\n]/.test(line)) {
    throw new Error("Excuse must be non-blank, a single line, and at most 180 characters.");
  }
}

async function main(): Promise<void> {
  validate(EXCUSE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
}

await main();
