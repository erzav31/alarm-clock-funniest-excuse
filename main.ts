// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes one excuse (one line, 1-100 characters) spoken by the alarm
// clock itself to /output/entry.txt. The line: the clock counted all
// 43,200 ticks of the night, then spent them watching its owner drool
// instead of ringing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I counted 43,200 ticks to 7 a.m., then spent them all watching you drool.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = LINE.trim();
  if (line.length < 1 || line.length > 100 || line.includes("\n")) {
    throw new Error(`line must be one line of 1-100 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: read the file back and compare it against
  // the expected line and its exact byte length. Any partial, altered,
  // or re-encoded write fails loudly instead of passing silently.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line || Buffer.byteLength(written, "utf8") !== 73) {
    throw new Error("entry.txt round-trip mismatch");
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();
