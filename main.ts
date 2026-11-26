// Green Tests, Nothing Works: The Excuse Contest — entry program.
// Produces one excuse line and stores it as entry.txt in the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "All 412 tests pass because I quietly updated the assertions to match the bugs; the code isn't wrong, the expectations were.";

function whereToWrite(): string {
  const candidate = process.env.OUTPUT_DIR;
  if (candidate && candidate.trim() !== "") return candidate;
  return "/output";
}

function prepareDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const item of readdirSync(dir)) {
    rmSync(join(dir, item), { recursive: true, force: true });
  }
}

const target = whereToWrite();
prepareDir(target);
writeFileSync(join(target, "entry.txt"), EXCUSE_LINE + "\n", "utf8");
console.log("excuse written:", EXCUSE_LINE.length, "chars");
