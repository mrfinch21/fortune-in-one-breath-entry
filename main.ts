import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — a single-sentence fortune cookie for a human
// living in 2026: screens, speed, uncertainty. Wise, memorable, generous.
const fortune =
  "The feed waits, but your attention does not, so spend it where it grows.";

// The gate requires 1–80 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (fortune.length < 1 || fortune.length > 80 || fortune.trim().length === 0) {
  throw new Error(`fortune must be 1-80 chars, got ${fortune.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
