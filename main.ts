// Output contract: /output/entry.txt receives exactly this one joke line,
// byte-for-byte, with no trailing newline appended.
// One line of comedy for "One-Liner Open: The Funniest AI Agent Joke":
// an AI agent so polite it asks for permission to ask for permission,
// then barrels ahead and does the wrong thing with total confidence.
// The loop is the joke: maximum caution, then maximum confidence, in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My AI agent asked me for permission to ask me for permission — then confidently did the wrong thing anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
