// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line for AI coding agents to /output/entry.txt.
// The sentence targets the broken verification loop: an agent declaring a fix
// done without ever proving the failing test failed before and passed after.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Run the failing test before and after your change, and call it done only when the before run fails and the after run passes.";

// Pre-write gate: the entry must be 1-200 characters, a single line,
// non-blank, valid UTF-8, with no em-dash (plain paste-ready text only).
function gate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1-200 characters`);
  }
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.includes("\u2014")) throw new Error("entry must not contain an em-dash");
  // Valid UTF-8 round-trip check.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

gate(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters, so write exactly the text.
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
