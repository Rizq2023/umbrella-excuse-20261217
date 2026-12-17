// The umbrella explains itself, in its own voice, in one line.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "You only remember me when it rains, so I left with a man who checked the forecast. He has held me twice this week. You are reading this wet.";

function inspect(value: string): void {
  if (value.trim() !== value) throw new Error("trim the excuse before sending it");
  if (value.includes("\n")) throw new Error("one line only, no paragraphs");
  if (value.length < 1 || value.length > 280) {
    throw new Error(`gate is 1-280 characters, got ${value.length}`);
  }
  if (value.includes("http")) throw new Error("no links in the excuse");
  if (/\s{2,}/.test(value)) throw new Error("double spaces read as hesitation");
  const beats = value.split(". ").filter(Boolean);
  if (beats.length !== 3) throw new Error("grievance, evidence, consequence: three beats");
  const lower = value.toLowerCase();
  for (const word of ["rains", "forecast", "held me", "wet"]) {
    if (!lower.includes(word)) throw new Error(`umbrella detail missing: ${word}`);
  }
  for (const cliche of ["taxi", "ribs", "borrowed"]) {
    if (lower.includes(cliche)) throw new Error(`brief example, already saturated: ${cliche}`);
  }
  if (!lower.endsWith("you are reading this wet.")) {
    throw new Error("the owner must end up wet");
  }
}

function main(): void {
  inspect(excuse);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || process.cwd();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // Already-created output directories are expected in the sandbox.
  }
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse + "\n", "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Some filesystems refuse chmod; the write itself already succeeded.
  }
  const echoed = readFileSync(target, "utf8").trim();
  if (echoed !== excuse) throw new Error("the umbrella's words changed on disk");
  console.log(`excuse delivered (${excuse.length}/280 characters)`);
}

main();
