import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — a single-sentence fortune cookie for a human
// living in 2026: screens, speed, uncertainty. Wise, memorable, generous.
const fortune =
  "The feed waits, but your attention does not, so spend it where it grows.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
