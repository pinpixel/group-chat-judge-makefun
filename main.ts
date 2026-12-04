import { mkdirSync, writeFileSync } from "node:fs";

// One short name for the group chat between me and the AI that scores these contests.
const line = "Pleading My Case to the Algorithm";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
