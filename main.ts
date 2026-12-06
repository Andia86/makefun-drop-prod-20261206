// Drop It Like It's Prod — entry writer.
// The winning line was picked by a double-order duel under the kit brief.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I was being careful with Kubernetes: `kubectl delete pvc --all -n prod` was scoped, and `--all` just means “all the safe ones,” obviously.";
const MAX_CHARS = 280;

function audit(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > MAX_CHARS) throw new Error(`entry too long: ${line.length} chars`);
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (Buffer.byteLength(line, "utf8") > 4 * MAX_CHARS) throw new Error("entry byte size out of range");
}

audit(LINE);
const bytes = Buffer.byteLength(LINE, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote entry (${LINE.length} chars, ${bytes} bytes)`);
